import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import axios from 'axios';
import './LoginPage.css';

export function LoginPage() {
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  // Handle standard login
  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!email || !password) {
      setError('Please enter your email and password.');
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post('/api/auth/login', { email, password });
      const { user } = response.data;

      // Persist the logged-in user (localStorage mirrors the existing pattern in the project)
      localStorage.setItem('user', JSON.stringify(user));
      localStorage.removeItem('guestMode');

      if (rememberMe) {
        localStorage.setItem('rememberMe', 'true');
      }

      setSuccess(`Welcome back, ${user.name}! Redirecting…`);
      setTimeout(() => navigate('/shop'), 1000);
    } catch (err) {
      const msg = err.response?.data?.error ?? 'Something went wrong. Please try again.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  // Guest login — skip auth entirely
  const handleGuestLogin = () => {
    localStorage.setItem('guestMode', 'true');
    localStorage.removeItem('user');
    navigate('/shop');
  };

  return (
    <>
      <title>Sign In — Shop</title>

      <div className="auth-page">
        <div className="auth-card">

          {/* ── Left: Form panel ─────────────────────── */}
          <div className="auth-form-panel">

            {/* Logo */}
            <Link to="/" className="auth-logo-link">
              <span className="auth-logo-text">Shop<strong>Smart</strong></span>
            </Link>

            <h1 className="auth-heading">Welcome back!</h1>
            <p className="auth-subheading">Sign in to your account to continue shopping.</p>

            <form className="auth-form" onSubmit={handleLogin} noValidate>

              {/* Status messages */}
              {error && (
                <div className="auth-error" role="alert">
                  ⚠ {error}
                </div>
              )}
              {success && (
                <div className="auth-success" role="status">
                  ✓ {success}
                </div>
              )}

              {/* Email */}
              <div className="auth-field">
                <label htmlFor="login-email" className="auth-label">Email</label>
                <input
                  id="login-email"
                  type="email"
                  className="auth-input"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                  required
                />
              </div>

              {/* Password */}
              <div className="auth-field">
                <label htmlFor="login-password" className="auth-label">Password</label>
                <input
                  id="login-password"
                  type="password"
                  className="auth-input"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  required
                />
              </div>

              {/* Remember me */}
              <div className="auth-checkbox-row">
                <input
                  id="login-remember"
                  type="checkbox"
                  className="auth-checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                <label htmlFor="login-remember" className="auth-checkbox-label">
                  Remember me for 30 days
                </label>
              </div>

              {/* Sign In button */}
              <button
                id="login-submit"
                type="submit"
                className="auth-btn-primary"
                disabled={loading}
              >
                {loading ? 'Signing in…' : 'Sign In'}
              </button>

              {/* Divider */}
              <div className="auth-divider">or</div>

              {/* Guest Login button */}
              <button
                id="login-guest"
                type="button"
                className="auth-btn-guest"
                onClick={handleGuestLogin}
              >
                <span>👤</span> Continue as Guest
              </button>

              {/* Switch to Signup */}
              <p className="auth-switch">
                Don&apos;t have an account?{' '}
                <Link to="/signup">Create one</Link>
              </p>

            </form>
          </div>

          {/* ── Right: Showcase panel ─────────────────── */}
          <div className="auth-showcase-panel">
            <div className="auth-showcase-content">

              <span className="auth-showcase-badge">✨ Premium Shopping</span>

              <h2 className="auth-showcase-headline">
                Shop Smarter,{' '}
                <span className="auth-showcase-highlight">Live Better</span>
              </h2>

              <p className="auth-showcase-desc">
                Thousands of handpicked products at unbeatable prices.
                Fast delivery, secure checkout, and hassle-free returns — all in one place.
              </p>

              {/* Stats */}
              <div className="auth-showcase-stats">
                <div className="auth-showcase-stat">
                  <span className="auth-stat-number">10K+</span>
                  <span className="auth-stat-label">Products</span>
                </div>
                <div className="auth-showcase-divider"></div>
                <div className="auth-showcase-stat">
                  <span className="auth-stat-number">50K+</span>
                  <span className="auth-stat-label">Customers</span>
                </div>
                <div className="auth-showcase-divider"></div>
                <div className="auth-showcase-stat">
                  <span className="auth-stat-number">4.9★</span>
                  <span className="auth-stat-label">Rating</span>
                </div>
              </div>

              {/* Testimonial card */}
              <div className="auth-testimonial">
                <div className="auth-testimonial-stars">★★★★★</div>
                <p className="auth-testimonial-text">
                  &ldquo;Best online shopping experience I&apos;ve had. The product quality
                  and delivery speed are consistently outstanding.&rdquo;
                </p>
                <div className="auth-testimonial-author">
                  <div className="auth-testimonial-avatar">😊</div>
                  <div>
                    <div className="auth-testimonial-name">Sarah M.</div>
                    <div className="auth-testimonial-role">Verified Customer</div>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </>
  );
}
