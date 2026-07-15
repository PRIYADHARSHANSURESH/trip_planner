import React, { useState } from "react";
import { X, Lock, Mail, User, ShieldAlert } from "lucide-react";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (userData: any) => void;
}

export const AuthModal: React.FC<Props> = ({ isOpen, onClose, onSuccess }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [isForgot, setIsForgot] = useState(false);
  
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [loading, setLoading] = useState(false);
  
  const [isOtpLogin, setIsOtpLogin] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState("");
  const [registerOtpSent, setRegisterOtpSent] = useState(false);

  if (!isOpen) return null;

  const resetForm = () => {
    setUsername("");
    setEmail("");
    setPassword("");
    setOtpCode("");
    setOtpSent(false);
    setRegisterOtpSent(false);
    setError("");
    setInfo("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setInfo("");
    setLoading(true);

    try {
      if (isForgot) {
        // Mock Forgot password
        setTimeout(() => {
          setInfo("A password reset link has been dispatched to your email address!");
          setLoading(false);
        }, 1000);
        return;
      }

      // OTP Sign In Flow
      if (isLogin && isOtpLogin) {
        if (!otpSent) {
          const response = await fetch("http://localhost:8081/api/auth/send-otp", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email }),
          });
          const data = await response.json();
          if (!response.ok) {
            throw new Error(data.message || "Failed to send OTP code.");
          }
          setOtpSent(true);
          setInfo("OTP sent successfully to your Gmail! Please check the backend Spring Boot console log to view your code.");
        } else {
          const response = await fetch("http://localhost:8081/api/auth/verify-otp", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, otp: otpCode }),
          });
          const data = await response.json();
          if (!response.ok) {
            throw new Error(data.message || "Invalid or expired OTP code.");
          }
          onSuccess(data);
          onClose();
        }
        return;
      }

      // User Registration Verification Flow
      if (!isLogin) {
        if (!registerOtpSent) {
          if (!username || !email || !password) {
            throw new Error("Please fill in all details (Username, Email, and Password).");
          }
          const response = await fetch("http://localhost:8081/api/auth/send-otp", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email }),
          });
          const data = await response.json();
          if (!response.ok) {
            throw new Error(data.message || "Failed to send verification code.");
          }
          setRegisterOtpSent(true);
          setInfo("OTP sent successfully to your Gmail! Please check the backend Spring Boot console log to view your code, then verify below.");
        } else {
          const response = await fetch("http://localhost:8081/api/auth/register-verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username, email, password, otp: otpCode }),
          });
          const data = await response.json();
          if (!response.ok) {
            throw new Error(data.message || "Invalid or expired OTP code.");
          }
          onSuccess(data);
          onClose();
        }
        return;
      }

      // Standard Password Sign In Flow
      const endpoint = "/api/auth/signin";
      const payload = { username, password };

      const response = await fetch(`http://localhost:8081${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Authentication failed");
      }

      onSuccess(data);
      onClose();
    } catch (err: any) {
      setError(err.message || "An authentication error occurred");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setLoading(true);
    setError("");
    try {
      const mockGooglePayload = {
        email: "karthik@google.com",
        name: "Karthik Google",
        picture: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80"
      };

      const response = await fetch("http://localhost:8081/api/auth/google", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(mockGooglePayload),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Google OAuth failed");

      onSuccess(data);
      onClose();
    } catch (err: any) {
      setError(err.message || "Google login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="w-full max-w-sm rounded-3xl glass-panel border border-slate-800 p-6 flex flex-col relative animate-scale-in">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-200 p-1 hover:bg-slate-800/60 rounded-lg cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header Title */}
        <div className="text-center mb-6">
          <h3 className="text-lg font-black text-slate-100">
            {isForgot ? "Reset Password" : isLogin ? "Welcome Back" : "Create Account"}
          </h3>
          <p className="text-[10px] text-slate-400 mt-1">
            {isForgot 
              ? "Enter your email to request a reset link" 
              : isLogin 
                ? "Sign in to access your wishlist & bookings" 
                : "Join to start custom trip planning"}
          </p>
        </div>

        {/* Alerts */}
        {error && (
          <div className="mb-4 flex items-center gap-2 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-[10px]">
            <ShieldAlert className="w-4 h-4 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}
        {info && (
          <div className="mb-4 flex items-center gap-2 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px]">
            <ShieldAlert className="w-4 h-4 flex-shrink-0" />
            <span>{info}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          
          {isLogin && !isForgot && (
            <div className="flex rounded-xl bg-slate-900/40 p-1 border border-slate-850 mb-1">
              <button
                type="button"
                onClick={() => { setIsOtpLogin(false); setError(""); setInfo(""); }}
                className={`flex-1 py-1.5 text-[10px] font-bold rounded-lg transition-all cursor-pointer ${!isOtpLogin ? "bg-amber-500 text-slate-950" : "text-slate-400 hover:text-slate-200"}`}
              >
                Password Sign In
              </button>
              <button
                type="button"
                onClick={() => { setIsOtpLogin(true); setError(""); setInfo(""); }}
                className={`flex-1 py-1.5 text-[10px] font-bold rounded-lg transition-all cursor-pointer ${isOtpLogin ? "bg-amber-500 text-slate-950" : "text-slate-400 hover:text-slate-200"}`}
              >
                Gmail OTP Sign In
              </button>
            </div>
          )}

          {isLogin && isOtpLogin ? (
            <>
              {/* OTP Login Form */}
              <div className="relative">
                <label className="text-[9px] text-slate-400 uppercase tracking-widest block mb-1">Gmail Address</label>
                <div className="relative">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="yourname@gmail.com"
                    className="w-full pl-9 pr-3 py-2 text-xs rounded-xl glass-input"
                    disabled={otpSent}
                  />
                  <Mail className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
                </div>
              </div>

              {otpSent && (
                <div className="relative">
                  <label className="text-[9px] text-slate-400 uppercase tracking-widest block mb-1">Verification OTP Code</label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      value={otpCode}
                      onChange={(e) => setOtpCode(e.target.value)}
                      placeholder="6-digit code (e.g. 123456)"
                      className="w-full pl-9 pr-3 py-2 text-xs rounded-xl glass-input text-center tracking-[0.2em] font-extrabold"
                    />
                    <Lock className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
                  </div>
                </div>
              )}
            </>
          ) : (
            <>
              {/* Standard Registration/Login Form */}
              {!isForgot && !isLogin && (
                <div className="relative">
                  <label className="text-[9px] text-slate-400 uppercase tracking-widest block mb-1">Username</label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      placeholder="e.g. karthik_raja"
                      className="w-full pl-9 pr-3 py-2 text-xs rounded-xl glass-input"
                      disabled={registerOtpSent}
                    />
                    <User className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
                  </div>
                </div>
              )}

              {(isForgot || !isLogin) && (
                <div className="relative">
                  <label className="text-[9px] text-slate-400 uppercase tracking-widest block mb-1">Email</label>
                  <div className="relative">
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full pl-9 pr-3 py-2 text-xs rounded-xl glass-input"
                      disabled={!isLogin && registerOtpSent}
                    />
                    <Mail className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
                  </div>
                </div>
              )}

              {!isForgot && (isLogin || !registerOtpSent) && (
                <div className="relative">
                  <div className="flex justify-between items-center mb-1">
                    <label className="text-[9px] text-slate-400 uppercase tracking-widest block">
                      {isLogin ? "Username or Email" : "Password"}
                    </label>
                    {isLogin && (
                      <button
                        type="button"
                        onClick={() => { setIsForgot(true); setError(""); setInfo(""); }}
                        className="text-[9px] text-amber-500 hover:underline cursor-pointer"
                      >
                        Forgot?
                      </button>
                    )}
                  </div>
                  <div className="relative">
                    {isLogin ? (
                      <>
                        <input
                          type="text"
                          required
                          value={username}
                          onChange={(e) => setUsername(e.target.value)}
                          placeholder="Username or email"
                          className="w-full pl-9 pr-3 py-2 text-xs rounded-xl glass-input"
                        />
                        <User className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
                      </>
                    ) : (
                      <>
                        <input
                          type="password"
                          required
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="••••••••"
                          className="w-full pl-9 pr-3 py-2 text-xs rounded-xl glass-input"
                          disabled={registerOtpSent}
                        />
                        <Lock className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
                      </>
                    )}
                  </div>
                </div>
              )}

              {!isForgot && isLogin && (
                <div className="relative">
                  <label className="text-[9px] text-slate-400 uppercase tracking-widest block mb-1">Password</label>
                  <div className="relative">
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full pl-9 pr-3 py-2 text-xs rounded-xl glass-input"
                    />
                    <Lock className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
                  </div>
                </div>
              )}

              {!isForgot && !isLogin && registerOtpSent && (
                <div className="relative animate-fade-in">
                  <label className="text-[9px] text-amber-400 font-bold uppercase tracking-widest block mb-1">
                    Gmail Verification OTP Code
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      value={otpCode}
                      onChange={(e) => setOtpCode(e.target.value)}
                      placeholder="6-digit code (e.g. 123456)"
                      className="w-full pl-9 pr-3 py-2 text-xs rounded-xl glass-input text-center tracking-[0.2em] font-extrabold"
                    />
                    <Lock className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
                  </div>
                </div>
              )}
            </>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 rounded-xl font-bold bg-amber-500 hover:bg-amber-600 text-slate-900 text-xs mt-2 transition-all cursor-pointer flex justify-center items-center"
          >
            {loading ? (
              <span className="w-4.5 h-4.5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin"></span>
            ) : isForgot ? (
              "Submit Reset Request"
            ) : isLogin ? (
              isOtpLogin ? (!otpSent ? "Send OTP Code" : "Verify & Sign In") : "Sign In"
            ) : (
              !registerOtpSent ? "Send Email OTP Code" : "Verify & Complete Registration"
            )}
          </button>
        </form>

        {/* Separator and Google Login */}
        {!isForgot && (
          <div className="flex flex-col gap-4 mt-6 pt-6 border-t border-slate-800/80">
            <div className="relative flex justify-center text-[9px] uppercase">
              <span className="bg-slate-900/60 px-2 text-slate-500">Or continue with</span>
            </div>
            <button
              onClick={handleGoogleLogin}
              disabled={loading}
              className="w-full py-2 rounded-xl border border-slate-850 hover:bg-slate-850/50 flex items-center justify-center gap-2 text-xs text-slate-300 font-semibold transition-all cursor-pointer"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path
                  fill="currentColor"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="currentColor"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="currentColor"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                />
                <path
                  fill="currentColor"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                />
              </svg>
              Google Sign-In
            </button>
          </div>
        )}

        {/* Toggle between login/signup */}
        <div className="text-center mt-6 text-[10px]">
          {isForgot ? (
            <button
              onClick={() => { setIsForgot(false); setIsLogin(true); setError(""); setInfo(""); }}
              className="text-amber-500 hover:underline cursor-pointer"
            >
              Back to Sign In
            </button>
          ) : (
            <span className="text-slate-400">
              {isLogin ? "Don't have an account? " : "Already have an account? "}
              <button
                onClick={() => { 
                  setIsLogin(!isLogin); 
                  resetForm();
                }}
                className="text-amber-500 hover:underline font-bold cursor-pointer"
              >
                {isLogin ? "Register" : "Sign In"}
              </button>
            </span>
          )}
        </div>

      </div>
    </div>
  );
};
