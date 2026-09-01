import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Login.css';

function Login() {
  // ---- State: the "memory boxes" for this form ----
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');       // holds an error message, if any
  const [loading, setLoading] = useState(false); // true while we're waiting on the backend

  const navigate = useNavigate(); // lets us redirect from code after login succeeds

  // ---- Handler: runs when the form is submitted ----
  const handleSubmit = async (e) => {
    e.preventDefault(); // stop the browser's default "reload the page" behavior on submit
    setError('');
    setLoading(true);

    try {
      // TODO: replace this URL with your actual Auth Service endpoint (via the API Gateway)
      const response = await fetch('http://localhost:8080/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        throw new Error('Invalid email or password');
      }

      const data = await response.json(); // expecting something like { token: "..." }

      // Save the JWT so later requests can prove who's logged in.
      // localStorage keeps it even if the page is refreshed.
      localStorage.setItem('token', data.token);

      navigate('/home'); // login succeeded -> send them to the home page
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // ---- Handler: Google login button ----
  const handleGoogleLogin = () => {
    // TODO: wire this up once the backend's Google OAuth flow is ready.
    // Typically this redirects to Google's login screen, then Google
    // redirects back to your backend with an auth code.
    window.location.href = 'http://localhost:8080/oauth2/authorization/google';
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h1 className="login-title">CivicVote</h1>
        <p className="login-subtitle">Sign in to cast your vote</p>

        {/* Only shown when there's an error to display */}
        {error && <div className="login-error">{error}</div>}

        <form onSubmit={handleSubmit} className="login-form">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <Link to="/forgot-password" className="forgot-link">
            Forgot password?
          </Link>

          <button type="submit" className="login-button" disabled={loading}>
            {loading ? 'Signing in...' : 'Log In'}
          </button>
        </form>

        <div className="divider">
          <span>or</span>
        </div>

        <button onClick={handleGoogleLogin} className="google-button" type="button">
          Continue with Google
        </button>

        <p className="signup-prompt">
          Don't have an account? <Link to="/signup">Create one</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
