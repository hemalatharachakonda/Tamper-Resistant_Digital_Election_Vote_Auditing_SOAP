import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { API_BASE } from '../../config';
import Navbar from '../../components/Navbar';
import ElectionResults from '../../components/ElectionResults';
import '../../shared.css';

function PastResults() {
  const { t } = useTranslation();
  const [elections, setElections] = useState([]);
  const [years, setYears] = useState([]);
  const [selectedYear, setSelectedYear] = useState(null);
  const [selectedElectionId, setSelectedElectionId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchClosed = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await fetch(`${API_BASE}/elections/eligible?status=CLOSED`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!response.ok) throw new Error(t('common.somethingWrong'));
        const data = await response.json();
        setElections(data);

        const uniqueYears = [...new Set(data.map((e) => e.year))].sort((a, b) => b - a);
        setYears(uniqueYears);
        setSelectedYear(uniqueYears[0] || null);
      } catch (err) {
        setError(err.message || t('common.somethingWrong'));
      } finally {
        setLoading(false);
      }
    };
    fetchClosed();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filteredElections = elections.filter((e) => e.year === selectedYear);

  if (selectedElectionId) {
    return (
      <div className="page">
        <Navbar role="VOTER" />
        <div className="content">
          <button className="btn-secondary" onClick={() => setSelectedElectionId(null)} style={{ marginBottom: 16 }}>
            {t('pastResults.backToList')}
          </button>
          <ElectionResults electionId={selectedElectionId} />
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <Navbar role="VOTER" />
      <div className="content">
        <h1 className="page-title">{t('pastResults.title')}</h1>
        <p className="page-subtitle">{t('pastResults.subtitle')}</p>

        {error && <div className="alert-error">{error}</div>}
        {loading && <p>{t('common.loading')}</p>}

        {!loading && years.length === 0 && (
          <div className="empty-state">{t('pastResults.empty')}</div>
        )}

        {years.length > 0 && (
          <div className="year-tabs">
            {years.map((year) => (
              <button
                key={year}
                className={`year-tab ${year === selectedYear ? 'active' : ''}`}
                onClick={() => setSelectedYear(year)}
              >
                {year}
              </button>
            ))}
          </div>
        )}

        {filteredElections.map((election) => (
          <div key={election.electionId} className="list-row">
            <div>
              <p className="list-row-title">{election.title}</p>
              <p className="list-row-meta">{t('voterHome.closed')} {election.endDate}</p>
            </div>
            <button className="btn-secondary" onClick={() => setSelectedElectionId(election.electionId)}>
              {t('pastResults.viewResults')}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PastResults;
