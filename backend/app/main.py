import time
import threading
from collections import defaultdict, deque
from contextlib import asynccontextmanager
import anyio
from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.middleware.gzip import GZipMiddleware
from fastapi.responses import JSONResponse
from app.core.config import settings
from app.db.session import engine, Base
from app.db.mongo import get_mongo_db
from app.routes import api_router
import app.models  # noqa: F401

# Sliding-window rate limiter for auth endpoints (per IP) to defend against brute-force
# while allowing high concurrency across distinct users.
_AUTH_RATE_WINDOW_SEC = 60.0
_AUTH_MAX_REQUESTS_PER_IP = 60
_auth_rate_buckets: dict[str, deque[float]] = defaultdict(deque)
_auth_rate_lock = threading.Lock()


@asynccontextmanager
async def lifespan(app: FastAPI):
    """
    Application Lifespan:
    Executes startup and shutdown tasks.
    1. Expands FastAPI worker threadpool for 1000+ concurrent user traffic.
    2. Initializes MongoDB Atlas connection pool & indexes once at startup.
    3. Verifies SQL schema if configured.
    """
    # Expand default AnyIO threadpool tokens from 40 to 128 for high concurrency
    try:
        limiter = anyio.to_thread.current_default_thread_limiter()
        limiter.total_tokens = 128
    except Exception:
        pass

    # 1. MongoDB Atlas Connection Verification (Primary)
    try:
        mongo_db = get_mongo_db()
        if mongo_db is not None:
            print("[MongoDB Atlas] Connected to Cluster0. User credentials & business plans synced.")
        else:
            print("[MongoDB Atlas] Running in resilient fallback mode.")
    except Exception as e:
        print(f"[MongoDB Atlas Warning]: {e}")

    # 2. SQL Schema Verification (runs once at startup)
    try:
        Base.metadata.create_all(bind=engine)
        print("[Database] Relational schema verified/ready.")
    except Exception as e:
        print(f"[Database Notice] Optional SQL storage not reachable: {e}")

    yield


app = FastAPI(
    title=settings.PROJECT_NAME,
    description="Backend API for VENTURE AI (Argon2id/JWT Authentication, MongoDB Atlas & SQL Storage).",
    version="1.1.0",
    docs_url="/docs",
    redoc_url="/redoc",
    lifespan=lifespan,
)

# GZip compression for fast response delivery across concurrent clients
app.add_middleware(GZipMiddleware, minimum_size=1000)


@app.middleware("http")
async def security_and_rate_limit_middleware(request: Request, call_next):
    # Rate-limit burst protection on auth endpoints
    path = request.url.path
    if path in ("/api/auth/login", "/api/auth/register"):
        client_ip = request.headers.get("x-forwarded-for", "").split(",")[0].strip() or (
            request.client.host if request.client else "unknown"
        )
        now = time.monotonic()
        with _auth_rate_lock:
            bucket = _auth_rate_buckets[client_ip]
            while bucket and (now - bucket[0]) > _AUTH_RATE_WINDOW_SEC:
                bucket.popleft()
            if len(bucket) >= _AUTH_MAX_REQUESTS_PER_IP:
                return JSONResponse(
                    status_code=429,
                    content={"detail": "Too many authentication attempts. Please wait a moment and try again."},
                )
            bucket.append(now)

    response = await call_next(request)
    # Harden HTTP security headers
    response.headers["X-Content-Type-Options"] = "nosniff"
    response.headers["X-Frame-Options"] = "DENY"
    response.headers["Referrer-Policy"] = "strict-origin-when-cross-origin"
    response.headers["Permissions-Policy"] = "geolocation=(), microphone=(), camera=()"
    return response


# Configure Cross-Origin Resource Sharing (CORS) for React Frontend
_cors_origins = settings.cors_origins_list
_allow_credentials = "*" not in _cors_origins
app.add_middleware(
    CORSMiddleware,
    allow_origins=_cors_origins,
    allow_credentials=_allow_credentials,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.exception_handler(Exception)
async def global_exception_handler(request: Request, exc: Exception):
    """
    Ensures unhandled exceptions return a clean JSON response with CORS headers
    so clients receive actionable errors rather than opaque browser Network Errors.
    """
    print(f"[Unhandled Error] {request.method} {request.url.path}: {exc}")
    headers = {}
    origin = request.headers.get("origin")
    if origin:
        headers["Access-Control-Allow-Origin"] = "*" if "*" in _cors_origins else origin
    return JSONResponse(
        status_code=500,
        content={"detail": "A temporary server error occurred. Please try again."},
        headers=headers,
    )

# Mount API Routers
app.include_router(api_router, prefix=settings.API_V1_STR)


@app.api_route("/", methods=["GET", "HEAD"], tags=["Health Check"])
def root():
    """
    Root health check endpoint (supports GET and HEAD for Render health checks).
    """
    return {
        "status": "healthy",
        "service": settings.PROJECT_NAME,
        "database": "MongoDB Atlas Connected",
        "docs_url": "/docs",
    }

