import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import Notification from '../components/Notification';
import {
  Eye,
  EyeOff,
  Loader2,
  CheckCircle2,
} from 'lucide-react';

export const LoginPage = () => {
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  // Active Tab: 'login' | 'signup'
  const initialTab = searchParams.get('tab') === 'signup' ? 'signup' : 'login';
  const [activeTab, setActiveTab] = useState(initialTab);

  // Distinct Form States for Login vs Sign Up
  const [loginData, setLoginData] = useState({
    email: '',
    password: '',
  });

  const [signupData, setSignupData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [successMsg, setSuccessMsg] = useState(null);
  const [authStage, setAuthStage] = useState('');

  useEffect(() => {
    const tab = searchParams.get('tab');
    if (tab === 'signup' || tab === 'login') {
      setActiveTab(tab);
    }
  }, [searchParams]);

  const switchTab = (tab) => {
    setActiveTab(tab);
    setSearchParams({ tab });
    setError(null);
    setSuccessMsg(null);
    setAuthStage('');
    setShowPassword(false);
    setShowConfirmPassword(false);
  };

  const handleLoginChange = (e) => {
    setLoginData({ ...loginData, [e.target.name]: e.target.value });
    if (error) setError(null);
  };

  const handleSignupChange = (e) => {
    setSignupData({ ...signupData, [e.target.name]: e.target.value });
    if (error) setError(null);
  };

  const formatAuthError = (err, fallbackMsg) => {
    if (err?.response?.data?.detail) {
      return typeof err.response.data.detail === 'string'
        ? err.response.data.detail
        : fallbackMsg;
    }
    if (err?.code === 'ECONNABORTED' || err?.message?.toLowerCase().includes('timeout')) {
      return 'Server is waking up. Please wait a few seconds and click Login again.';
    }
    if (err?.code === 'ERR_NETWORK' || err?.message === 'Network Error') {
      return 'Unable to connect to the authentication server right now. Please try again in a few seconds.';
    }
    return err?.message || fallbackMsg;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    if (activeTab === 'login') {
      const cleanEmail = loginData.email.trim();
      if (!cleanEmail) {
        setError('Please enter your registered email address.');
        return;
      }
      if (!loginData.password) {
        setError('Please enter your password.');
        return;
      }

      setLoading(true);
      setAuthStage('Verifying your credentials...');

      try {
        await login(cleanEmail, loginData.password);
        setAuthStage('Welcome back! Opening your executive workspace...');
        const destination = searchParams.get('redirect') || '/dashboard';
        setTimeout(() => navigate(destination), 300);
      } catch (err) {
        setError(formatAuthError(err, 'Invalid email or password.'));
      } finally {
        setLoading(false);
        setAuthStage('');
      }
    } else {
      const cleanName = signupData.fullName.trim();
      const cleanEmail = signupData.email.trim();

      if (cleanName.length < 2) {
        setError('Please enter your full name (at least 2 characters).');
        return;
      }
      if (!cleanEmail) {
        setError('Please enter a valid email address.');
        return;
      }
      if (signupData.password.length < 6) {
        setError('Password must be at least 6 characters long.');
        return;
      }
      if (signupData.password !== signupData.confirmPassword) {
        setError('Passwords do not match. Please confirm your password.');
        return;
      }

      setLoading(true);
      setAuthStage('Creating your Venture AI account...');

      try {
        await register(cleanName, cleanEmail, signupData.password);
        setAuthStage('Account created! Opening your executive workspace...');
        const destination = searchParams.get('redirect') || '/dashboard';
        setTimeout(() => navigate(destination), 300);
      } catch (err) {
        setError(formatAuthError(err, 'Registration could not be completed. Please try another email.'));
      } finally {
        setLoading(false);
        setAuthStage('');
      }
    }
  };

  return (
    <div className="w-full max-w-[440px] sm:max-w-[480px]">
      {/* CYAN / TURQUOISE CARD */}
      <div className="bg-[#00F2DE] rounded-[36px] sm:rounded-[44px] p-8 sm:p-10 shadow-[0_20px_60px_-15px_rgba(0,242,222,0.4)] relative">
        {/* Segmented Mode Switcher */}
        <div className="flex bg-[#0B2545]/10 p-1 rounded-full mb-6">
          <button
            type="button"
            onClick={() => switchTab('login')}
            className={`flex-1 py-2 rounded-full text-xs sm:text-sm font-extrabold uppercase tracking-wider transition-all cursor-pointer ${
              activeTab === 'login'
                ? 'bg-[#0B2545] text-white shadow-md'
                : 'text-[#0B2545] hover:bg-white/40'
            }`}
          >
            Login
          </button>
          <button
            type="button"
            onClick={() => switchTab('signup')}
            className={`flex-1 py-2 rounded-full text-xs sm:text-sm font-extrabold uppercase tracking-wider transition-all cursor-pointer ${
              activeTab === 'signup'
                ? 'bg-[#0B2545] text-white shadow-md'
                : 'text-[#0B2545] hover:bg-white/40'
            }`}
          >
            Sign Up
          </button>
        </div>

        {/* Title */}
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B2545] tracking-tight text-center leading-tight mb-6">
          {activeTab === 'login' ? 'LOGIN TO YOUR' : 'CREATE YOUR'}{' '}
          <span className="block">ACCOUNT</span>
        </h1>

        {/* Notifications & Progress */}
        {error && (
          <div className="mb-5">
            <Notification type="error" message={error} onClose={() => setError(null)} />
          </div>
        )}

        {successMsg && (
          <div className="mb-5 flex items-center gap-2 p-3 rounded-2xl bg-white/80 border border-[#0B2545]/20 text-[#0B2545] text-xs font-bold">
            <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
            <span>{successMsg}</span>
          </div>
        )}

        {authStage && (
          <div className="mb-5 flex items-center gap-2 p-3 rounded-2xl bg-white/90 border border-[#0B2545]/20 text-[#0B2545] text-xs font-bold animate-pulse">
            <Loader2 className="w-4 h-4 animate-spin text-[#0B2545] shrink-0" />
            <span>{authStage}</span>
          </div>
        )}

        {/* Distinct Form per Tab */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {activeTab === 'login' ? (
            <>
              {/* LOGIN FIELD 1: Email Address */}
              <div>
                <label className="block text-sm sm:text-base font-semibold text-[#0B2545] mb-1.5 pl-1">
                  Email Address :
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  autoComplete="email"
                  value={loginData.email}
                  onChange={handleLoginChange}
                  placeholder="name@company.com"
                  className="w-full bg-[#F0F4F8] text-[#0B2545] font-medium placeholder-slate-400 rounded-full px-6 py-3 sm:py-3.5 shadow-[inset_0_2px_4px_rgba(0,0,0,0.06),0_2px_8px_rgba(0,0,0,0.04)] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0B2545]/30 transition-all text-sm sm:text-base"
                />
              </div>

              {/* LOGIN FIELD 2: Password */}
              <div>
                <label className="block text-sm sm:text-base font-semibold text-[#0B2545] mb-1.5 pl-1">
                  Password :
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    required
                    autoComplete="current-password"
                    value={loginData.password}
                    onChange={handleLoginChange}
                    placeholder="Enter your password"
                    className="w-full bg-[#F0F4F8] text-[#0B2545] font-medium placeholder-slate-400 rounded-full pl-6 pr-12 py-3 sm:py-3.5 shadow-[inset_0_2px_4px_rgba(0,0,0,0.06),0_2px_8px_rgba(0,0,0,0.04)] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0B2545]/30 transition-all text-sm sm:text-base"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#0B2545] transition-colors p-1"
                    tabIndex={-1}
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>
            </>
          ) : (
            <>
              {/* SIGNUP FIELD 1: Full Name */}
              <div>
                <label className="block text-sm font-semibold text-[#0B2545] mb-1.5 pl-1">
                  Full Name :
                </label>
                <input
                  type="text"
                  name="fullName"
                  required
                  autoComplete="name"
                  value={signupData.fullName}
                  onChange={handleSignupChange}
                  placeholder="e.g. Jagadeesh Babu"
                  className="w-full bg-[#F0F4F8] text-[#0B2545] font-medium placeholder-slate-400 rounded-full px-6 py-3 shadow-[inset_0_2px_4px_rgba(0,0,0,0.06),0_2px_8px_rgba(0,0,0,0.04)] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0B2545]/30 transition-all text-sm"
                />
              </div>

              {/* SIGNUP FIELD 2: Email Address */}
              <div>
                <label className="block text-sm font-semibold text-[#0B2545] mb-1.5 pl-1">
                  Email Address :
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  autoComplete="email"
                  value={signupData.email}
                  onChange={handleSignupChange}
                  placeholder="name@company.com"
                  className="w-full bg-[#F0F4F8] text-[#0B2545] font-medium placeholder-slate-400 rounded-full px-6 py-3 shadow-[inset_0_2px_4px_rgba(0,0,0,0.06),0_2px_8px_rgba(0,0,0,0.04)] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0B2545]/30 transition-all text-sm"
                />
              </div>

              {/* SIGNUP FIELD 3: Password */}
              <div>
                <label className="block text-sm font-semibold text-[#0B2545] mb-1.5 pl-1">
                  Create Password :
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    required
                    minLength={6}
                    autoComplete="new-password"
                    value={signupData.password}
                    onChange={handleSignupChange}
                    placeholder="Minimum 6 characters"
                    className="w-full bg-[#F0F4F8] text-[#0B2545] font-medium placeholder-slate-400 rounded-full pl-6 pr-12 py-3 shadow-[inset_0_2px_4px_rgba(0,0,0,0.06),0_2px_8px_rgba(0,0,0,0.04)] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0B2545]/30 transition-all text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#0B2545] transition-colors p-1"
                    tabIndex={-1}
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {/* SIGNUP FIELD 4: Confirm Password */}
              <div>
                <label className="block text-sm font-semibold text-[#0B2545] mb-1.5 pl-1">
                  Confirm Password :
                </label>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    name="confirmPassword"
                    required
                    minLength={6}
                    autoComplete="new-password"
                    value={signupData.confirmPassword}
                    onChange={handleSignupChange}
                    placeholder="Re-enter your password"
                    className="w-full bg-[#F0F4F8] text-[#0B2545] font-medium placeholder-slate-400 rounded-full pl-6 pr-12 py-3 shadow-[inset_0_2px_4px_rgba(0,0,0,0.06),0_2px_8px_rgba(0,0,0,0.04)] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0B2545]/30 transition-all text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#0B2545] transition-colors p-1"
                    tabIndex={-1}
                  >
                    {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>
            </>
          )}

          {/* Bottom Row: Toggle link and prominent white pill Button */}
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs sm:text-sm text-[#0B2545] font-medium text-center sm:text-left">
              {activeTab === 'login' ? (
                <>
                  Don't have an account?{' '}
                  <button
                    type="button"
                    onClick={() => switchTab('signup')}
                    className="font-bold underline hover:opacity-80 transition-opacity cursor-pointer text-[#0B2545]"
                  >
                    Sign Up now
                  </button>
                </>
              ) : (
                <>
                  Already have an account?{' '}
                  <button
                    type="button"
                    onClick={() => switchTab('login')}
                    className="font-bold underline hover:opacity-80 transition-opacity cursor-pointer text-[#0B2545]"
                  >
                    Login now
                  </button>
                </>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full sm:w-auto min-w-[140px] px-8 py-3.5 bg-white hover:bg-slate-50 active:scale-95 text-[#0B2545] font-black text-base sm:text-lg tracking-wider uppercase rounded-full shadow-[0_4px_14px_rgba(0,0,0,0.12)] hover:shadow-[0_6px_20px_rgba(0,0,0,0.18)] transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin text-[#0B2545]" />
                  <span>Wait...</span>
                </>
              ) : (
                <span>{activeTab === 'login' ? 'LOGIN' : 'SIGN UP'}</span>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
