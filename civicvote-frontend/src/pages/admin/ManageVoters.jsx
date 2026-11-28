import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { API_BASE } from '../../config';
import { INDIAN_STATES } from '../../constants/states';
import Navbar from '../../components/Navbar';
import '../../shared.css';

function ManageVoters() {
  const { t } = useTranslation();
  const [voters, setVoters] = useState([]);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [state, setState] = useState(INDIAN_STATES[0]);
  const [organization, setOrganization] = useState('');
  const [city, setCity] = useState('');

  const fetchVoters = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE}/auth/admin/voters`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!response.ok) throw new Error(t('common.somethingWrong'));
      const data = await response.json();
      setVoters(data);
    } catch (err) {
      setError(err.message || t('common.somethingWrong'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVoters();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleAddVoter = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setAdding(true);
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE}/auth/admin/create-voter`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ name, email, password, state, organization, city }),
      });
      if (!response.ok) throw new Error(t('common.somethingWrong'));
      setSuccess(t('manageVoters.addedSuccess'));
      setName('');
      setEmail('');
      setPassword('');
      setOrganization('');
      setCity('');
      fetchVoters();
    } catch (err) {
      setError(err.message || t('common.somethingWrong'));
    } finally {
      setAdding(false);
    }
  };

  const handleToggleActive = async (voterId, isActive) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE}/auth/admin/voters/${voterId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ isActive: !isActive }),
      });
      if (!response.ok) throw new Error(t('common.somethingWrong'));
      setVoters(voters.map((v) => (v.userId === voterId ? { ...v, isActive: !isActive } : v)));
    } catch (err) {
      setError(err.message || t('common.somethingWrong'));
    }
  };

  return (
    <div className="page">
      <Navbar role="ADMIN" />
      <div className="content">
        <h1 className="page-title">{t('manageVoters.title')}</h1>
        <p className="page-subtitle">{t('manageVoters.subtitle')}</p>

        {error && <div className="alert-error">{error}</div>}
        {success && <div className="alert-success">{success}</div>}

        <div className="card" style={{ marginBottom: 24 }}>
          <p className="list-row-title">{t('manageVoters.addVoter')}</p>
          <form onSubmit={handleAddVoter}>
            <div className="form-group">
              <label>{t('manageVoters.fullName')}</label>
              <input value={name} onChange={(e) => setName(e.target.value)} required />
            </div>
            <div className="form-group">
              <label>{t('manageVoters.email')}</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
            <div className="form-group">
              <label>{t('manageVoters.password') || 'Temporary Password'}</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label>{t('manageVoters.stateHelp')}</label>
              <select value={state} onChange={(e) => setState(e.target.value)}>
                {INDIAN_STATES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>{t('manageVoters.cityHelp') || 'City'}</label>
              <input value={city} onChange={(e) => setCity(e.target.value)} />
            </div>
            <div className="form-group">
              <label>{t('manageVoters.orgHelp')}</label>
              <input value={organization} onChange={(e) => setOrganization(e.target.value)} />
            </div>
            <button type="submit" className="btn-primary" disabled={adding}>
              {adding ? t('manageVoters.adding') : t('manageVoters.add')}
            </button>
          </form>
        </div>

        <p className="list-row-title">{t('manageVoters.allVoters')}</p>
        {loading && <p>{t('common.loading')}</p>}
        {!loading && voters.length === 0 && <div className="empty-state">{t('manageVoters.empty')}</div>}

        {voters.map((voter) => (
          <div key={voter.userId} className="list-row">
            <div>
              <p className="list-row-title">
                {voter.name}{' '}
                <span className={`badge ${voter.isActive ? 'badge-active' : 'badge-closed'}`}>
                  {voter.isActive ? t('manageVoters.active') : t('manageVoters.inactive')}
                </span>
              </p>
              <p className="list-row-meta">
                {voter.email} · {voter.state}
                {voter.city ? `, ${voter.city}` : ''}
                {voter.organization ? ` · ${voter.organization}` : ''}
              </p>
            </div>
            <button
              className={voter.isActive ? 'btn-danger' : 'btn-secondary'}
              onClick={() => handleToggleActive(voter.userId, voter.isActive)}
            >
              {voter.isActive ? t('manageVoters.deactivate') : t('manageVoters.reactivate')}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ManageVoters;
