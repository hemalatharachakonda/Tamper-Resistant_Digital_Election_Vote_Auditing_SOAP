import { useState } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { API_BASE } from '../../config';
import LanguageSwitcher from '../../components/LanguageSwitcher';
import '../../shared.css';
import './Login.css';

function VerifyOtp() {
  const { t } = useTranslation();
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const email = location.state?.email;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE}/auth/verify-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp }),
      });
      if (!response.ok) throw new Error(t('common.somethingWrong'));
      navigate('/reset-password', { state: { email, otp } });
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
        <h1 className="login-title">{t('verifyOtp.title')}</h1>
        <p className="login-subtitle">{t('verifyOtp.subtitle')} {email || ''}</p>

        {error && <div className="login-error">{error}</div>}

        <form onSubmit={handleSubmit} className="login-form">
          <label htmlFor="otp">{t('verifyOtp.otpLabel')}</label>
          <input
            id="otp"
            type="text"
            maxLength={6}
            placeholder="123456"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            required
          />

          <button type="submit" className="login-button" disabled={loading}>
            {loading ? t('verifyOtp.verifying') : t('verifyOtp.verify')}
          </button>
        </form>

        <p className="signup-prompt">
          <Link to="/forgot-password">{t('verifyOtp.resend')}</Link>
        </p>
      </div>
    </div>
  );
}

export default VerifyOtp;
