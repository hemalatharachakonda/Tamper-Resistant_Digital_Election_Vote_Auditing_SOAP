import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { API_BASE } from '../../config';
import LanguageSwitcher from '../../components/LanguageSwitcher';
import '../../shared.css';
import './Login.css';

function ForgotPassword() {
  const { t } = useTranslation();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE}/auth/forgot-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      if (!response.ok) throw new Error(t('common.somethingWrong'));
      navigate('/verify-otp', { state: { email } });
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
        <h1 className="login-title">{t('forgotPassword.title')}</h1>
        <p className="login-subtitle">{t('forgotPassword.subtitle')}</p>

        {error && <div className="login-error">{error}</div>}

        <form onSubmit={handleSubmit} className="login-form">
          <label htmlFor="email">{t('forgotPassword.emailLabel')}</label>
          <input
            id="email"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <button type="submit" className="login-button" disabled={loading}>
            {loading ? t('forgotPassword.sendingOtp') : t('forgotPassword.sendOtp')}
          </button>
        </form>

        <p className="signup-prompt">
          <Link to="/login">{t('forgotPassword.backToLogin')}</Link>
        </p>
      </div>
    </div>
  );
}

export default ForgotPassword;
