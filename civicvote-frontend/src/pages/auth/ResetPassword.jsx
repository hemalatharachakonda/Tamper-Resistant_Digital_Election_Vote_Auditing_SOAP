import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { API_BASE } from '../../config';
import LanguageSwitcher from '../../components/LanguageSwitcher';
import '../../shared.css';
import './Login.css';

function ResetPassword() {
  const { t } = useTranslation();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { email, otp } = location.state || {};

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError(t('resetPassword.mismatch'));
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${API_BASE}/auth/reset-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp, newPassword: password }),
      });
      if (!response.ok) throw new Error(t('common.somethingWrong'));
      navigate('/login');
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
        <h1 className="login-title">{t('resetPassword.title')}</h1>
        <p className="login-subtitle">{t('resetPassword.subtitle')}</p>

        {error && <div className="login-error">{error}</div>}

        <form onSubmit={handleSubmit} className="login-form">
          <label htmlFor="password">{t('resetPassword.newPassword')}</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <label htmlFor="confirmPassword">{t('resetPassword.confirmPassword')}</label>
          <input
            id="confirmPassword"
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />

          <button type="submit" className="login-button" disabled={loading}>
            {loading ? t('resetPassword.saving') : t('resetPassword.reset')}
          </button>
        </form>
      </div>
    </div>
  );
}

export default ResetPassword;
