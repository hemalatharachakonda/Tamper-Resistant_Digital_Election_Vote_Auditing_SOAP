import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { API_BASE } from '../../config';
import Navbar from '../../components/Navbar';
import '../../shared.css';

function Home() {
  const { t } = useTranslation();
  const [elections, setElections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchElections = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await fetch(`${API_BASE}/elections/eligible`, {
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
    fetchElections();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const activeElections = elections.filter((e) => e.status === 'ACTIVE');
  const closedElections = elections.filter((e) => e.status === 'CLOSED');

  return (
    <div className="page">
      <Navbar role="VOTER" />
      <div className="content">
        <h1 className="page-title">{t('voterHome.title')}</h1>
        <p className="page-subtitle">{t('voterHome.subtitle')}</p>

        {error && <div className="alert-error">{error}</div>}
        {loading && <p>{t('common.loading')}</p>}

        {!loading && activeElections.length === 0 && !error && (
          <div className="empty-state">{t('voterHome.empty')}</div>
        )}

        {activeElections.map((election) => (
          <div key={election.electionId} className="list-row">
            <div>
              <p className="list-row-title">{election.title}</p>
              <p className="list-row-meta">{t('voterHome.closes')} {election.endTime}</p>
            </div>
            <button
              className="btn-primary"
              onClick={() => navigate(`/election/${election.electionId}`)}
            >
              {t('voterHome.castVote')}
            </button>
          </div>
        ))}

        {closedElections.length > 0 && (
          <>
            <h2 className="page-title" style={{ marginTop: 32 }}>{t('voterHome.recentlyClosed')}</h2>
            {closedElections.slice(0, 3).map((election) => (
              <div key={election.electionId} className="list-row" style={{ opacity: 0.75 }}>
                <div>
                  <p className="list-row-title">{election.title}</p>
                  <p className="list-row-meta">{t('voterHome.closed')} {election.endTime}</p>
                </div>
                <button
                  className="btn-secondary"
                  onClick={() => navigate('/past-results')}
                >
                  {t('voterHome.pastResults')}
                </button>
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  );
}

export default Home;
