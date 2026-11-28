import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { API_BASE } from '../../config';
import Navbar from '../../components/Navbar';
import '../../shared.css';

function ManageElections() {
  const { t } = useTranslation();
  const [elections, setElections] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchElections = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE}/elections`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!response.ok) throw new Error(t('common.somethingWrong'));
      const data = await response.json();
      setElections(data);
    } catch (err) {
      setError(err.message || t('common.somethingWrong'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchElections();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleDelete = async (electionId) => {
    if (!window.confirm(t('manageElections.confirmDelete'))) return;
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE}/elections/${electionId}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!response.ok) throw new Error(t('common.somethingWrong'));
      setElections(elections.filter((e) => e.electionId !== electionId));
    } catch (err) {
      setError(err.message || t('common.somethingWrong'));
    }
  };

  const badgeClass = (status) => {
    if (status === 'ACTIVE') return 'badge-active';
    if (status === 'CLOSED') return 'badge-closed';
    return 'badge-upcoming';
  };

  return (
    <div className="page">
      <Navbar role="ADMIN" />
      <div className="content">
        <h1 className="page-title">{t('manageElections.title')}</h1>
        <p className="page-subtitle">{t('manageElections.subtitle')}</p>

        {error && <div className="alert-error">{error}</div>}
        {loading && <p>{t('common.loading')}</p>}
        {!loading && elections.length === 0 && (
          <div className="empty-state">{t('manageElections.empty')}</div>
        )}

        {elections.map((election) => (
          <div key={election.electionId} className="list-row">
            <div>
              <p className="list-row-title">
                {election.title}{' '}
                <span className={`badge ${badgeClass(election.status)}`}>{election.status}</span>
              </p>
              <p className="list-row-meta">
                {election.electionType === 'POLITICAL' ? election.state : election.organization}
                {' · '}{election.startDate} to {election.endDate}
              </p>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button className="btn-secondary" disabled={election.locked}>
                {t('manageElections.edit')}
              </button>
              <button
                className="btn-danger"
                disabled={election.locked}
                onClick={() => handleDelete(election.electionId)}
              >
                {t('manageElections.delete')}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ManageElections;
