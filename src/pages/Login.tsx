import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, Mail, Lock, Eye, EyeOff, AlertCircle, LogIn } from 'lucide-react';
import { useAuthStore, createFirebaseTestUser } from '../stores/authStore';
import { isFirebaseConfigured } from '../config/firebase';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [validationError, setValidationError] = useState('');
  const [signupMessage, setSignupMessage] = useState('');
  const { login, demoLogin, loading, error, clearError } = useAuthStore();
  const navigate = useNavigate();

  const validate = (): boolean => {
    if (!email.trim()) {
      setValidationError('Email is required.');
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setValidationError('Please enter a valid email address.');
      return false;
    }
    if (!password) {
      setValidationError('Password is required.');
      return false;
    }
    if (password.length < 6) {
      setValidationError('Password must be at least 6 characters.');
      return false;
    }
    setValidationError('');
    return true;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    clearError();
    setSignupMessage('');
    if (!validate()) return;
    try {
      await login(email, password);
      navigate('/');
    } catch {
      // error is set in the store
    }
  };

  const handleDemoLogin = () => {
    demoLogin();
    navigate('/');
  };

  const handleSignUp = async () => {
    clearError();
    setSignupMessage('');
    if (!validate()) return;
    try {
      await createFirebaseTestUser(email, password);
      setSignupMessage('Account created! You can now sign in.');
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Sign up failed.';
      if (message.includes('email-already-in-use')) {
        setValidationError('This email is already registered. Try signing in.');
      } else {
        setValidationError(message);
      }
    }
  };

  const displayError = validationError || error;

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-header">
          <div className="login-logo">
            <Heart size={32} />
          </div>
          <h1>MedCare</h1>
          <p>Healthcare Management Platform</p>
        </div>

        {!isFirebaseConfigured && (
          <div className="demo-banner">
            <p>Firebase is not configured. Use <strong>Demo Login</strong> to explore the app, or add Firebase credentials to <code>.env</code> for real authentication.</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="login-form" noValidate>
          {displayError && (
            <div className="login-error">
              <AlertCircle size={16} />
              <span>{displayError}</span>
            </div>
          )}

          {signupMessage && (
            <div className="login-success">
              <span>{signupMessage}</span>
            </div>
          )}

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <div className="input-wrapper">
              <Mail size={18} className="input-icon" />
              <input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setValidationError('');
                  setSignupMessage('');
                  clearError();
                }}
                autoComplete="email"
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <div className="input-wrapper">
              <Lock size={18} className="input-icon" />
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setValidationError('');
                  setSignupMessage('');
                  clearError();
                }}
                autoComplete="current-password"
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {isFirebaseConfigured && (
            <div className="login-actions">
              <button type="submit" className="login-btn" disabled={loading}>
                {loading ? <span className="spinner-sm" /> : 'Sign In'}
              </button>
              <button
                type="button"
                className="login-btn signup-btn"
                onClick={handleSignUp}
                disabled={loading}
              >
                Create Account
              </button>
            </div>
          )}

          {!isFirebaseConfigured && (
            <button type="submit" className="login-btn" disabled={loading}>
              {loading ? <span className="spinner-sm" /> : 'Sign In'}
            </button>
          )}
        </form>

        <div className="login-divider">
          <span>or</span>
        </div>

        <button className="demo-login-btn" onClick={handleDemoLogin}>
          <LogIn size={18} />
          Demo Login (No Firebase Required)
        </button>

        {isFirebaseConfigured && (
          <p className="login-hint">
            Firebase is connected. Sign in or create a new account above.
          </p>
        )}
      </div>
    </div>
  );
}
