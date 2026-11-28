import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { API_BASE } from '../../config';
import LanguageSwitcher from '../../components/LanguageSwitcher';
import '../../shared.css';
import './Login.css';

function Login() {
  const { t } = useTranslation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch(`${API_BASE}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        throw new Error(t('common.somethingWrong'));
      }

      const data = await response.json();
      localStorage.setItem('token', data.token);
      localStorage.setItem('role', 'VOTER');

      if (data.mustChangePassword) {
        navigate('/change-password');
      } else {
        navigate('/home');
      }
    } catch (err) {
      setError(err.message || t('common.somethingWrong'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="auth-language-bar">
        <LanguageSwitcher />
      </div>
      <div className="login-card">
        <h1 className="login-title">{t('login.title')}</h1>
        <p className="login-subtitle">{t('login.subtitle')}</p>

        {error && <div className="login-error">{error}</div>}

        <form onSubmit={handleSubmit} className="login-form">
          <label htmlFor="email">{t('login.email')}</label>
          <input
            id="email"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label htmlFor="password">{t('login.password')}</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <Link to="/forgot-password" className="forgot-link">
            {t('login.forgotPassword')}
          </Link>

          <button type="submit" className="login-button" disabled={loading}>
            {loading ? t('login.signingIn') : t('login.logIn')}
          </button>
        </form>

        <p className="signup-prompt">
          {t('login.adminPrompt')} <Link to="/admin/login">{t('login.adminLoginHere')}</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
