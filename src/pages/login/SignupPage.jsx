import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import axios from 'axios';
import './LoginPage.css';

export function SignupPage() {
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  // Handle registration
  const handleSignup = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!name || !email || !password || !confirmPassword) {
      setError('Please fill in all fields.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setLoading(true);
    try {
      await axios.post('/api/auth/register', { name, email, password });

      setSuccess('Account created! Redirecting to sign in…');
      setTimeout(() => navigate('/login'), 1200);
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
      <title>Create Account — Shop</title>

      <div className="auth-page">
        <div className="auth-card">

          {/* ── Left: Form panel ─────────────────────── */}
          <div className="auth-form-panel">

            {/* Logo */}
            <Link to="/" className="auth-logo-link">
              <span className="auth-logo-text">Shop<strong>Smart</strong></span>
            </Link>

            <h1 className="auth-heading">Let&apos;s get started!</h1>
            <p className="auth-subheading">Create your free account in seconds.</p>

            <form className="auth-form" onSubmit={handleSignup} noValidate>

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

              {/* Full Name */}
              <div className="auth-field">
                <label htmlFor="signup-name" className="auth-label">Full Name</label>
                <input
                  id="signup-name"
                  type="text"
                  className="auth-input"
                  placeholder="Jane Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  autoComplete="name"
                  required
                />
              </div>

              {/* Email */}
              <div className="auth-field">
                <label htmlFor="signup-email" className="auth-label">Email</label>
                <input
                  id="signup-email"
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
                <label htmlFor="signup-password" className="auth-label">Password</label>
                <input
                  id="signup-password"
                  type="password"
                  className="auth-input"
                  placeholder="Min. 6 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="new-password"
                  required
                />
              </div>

              {/* Confirm Password */}
              <div className="auth-field">
                <label htmlFor="signup-confirm" className="auth-label">Confirm Password</label>
                <input
                  id="signup-confirm"
                  type="password"
                  className="auth-input"
                  placeholder="••••••••"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  autoComplete="new-password"
                  required
                />
              </div>

              {/* Create Account button */}
              <button
                id="signup-submit"
                type="submit"
                className="auth-btn-primary"
                disabled={loading}
              >
                {loading ? 'Creating account…' : 'Create Account'}
              </button>

              {/* Divider */}
              <div className="auth-divider">or</div>

              {/* Guest Login button */}
              <button
                id="signup-guest"
                type="button"
                className="auth-btn-guest"
                onClick={handleGuestLogin}
              >
                <span>👤</span> Continue as Guest
              </button>

              {/* Switch to Login */}
              <p className="auth-switch">
                Already have an account?{' '}
                <Link to="/login">Log in</Link>
              </p>

            </form>
          </div>

          {/* ── Right: Showcase panel ─────────────────── */}
          <div className="auth-showcase-panel">
            <div className="auth-showcase-content">

              <span className="auth-showcase-badge">🛍️ Join 50,000+ Shoppers</span>

              <h2 className="auth-showcase-headline">
                Everything you need,{' '}
                <span className="auth-showcase-highlight">delivered fast</span>
              </h2>

              <p className="auth-showcase-desc">
                Sign up once and enjoy a seamless shopping experience across
                all your devices. Track orders, save favourites, and checkout
                in seconds every time.
              </p>

              {/* Stats */}
              <div className="auth-showcase-stats">
                <div className="auth-showcase-stat">
                  <span className="auth-stat-number">Free</span>
                  <span className="auth-stat-label">To Join</span>
                </div>
                <div className="auth-showcase-divider"></div>
                <div className="auth-showcase-stat">
                  <span className="auth-stat-number">24/7</span>
                  <span className="auth-stat-label">Support</span>
                </div>
                <div className="auth-showcase-divider"></div>
                <div className="auth-showcase-stat">
                  <span className="auth-stat-number">30-Day</span>
                  <span className="auth-stat-label">Returns</span>
                </div>
              </div>

              {/* Testimonial card */}
              <div className="auth-testimonial">
                <div className="auth-testimonial-stars">★★★★★</div>
                <p className="auth-testimonial-text">
                  &ldquo;Setting up my account took less than a minute.
                  The checkout process is incredibly smooth and the products
                  always arrive on time!&rdquo;
                </p>
                <div className="auth-testimonial-author">
                  <div className="auth-testimonial-avatar">🙂</div>
                  <div>
                    <div className="auth-testimonial-name">James K.</div>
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
