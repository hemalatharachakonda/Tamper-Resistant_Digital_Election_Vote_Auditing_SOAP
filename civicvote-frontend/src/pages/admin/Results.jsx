import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { API_BASE } from '../../config';
import Navbar from '../../components/Navbar';
import ElectionResults from '../../components/ElectionResults';
import '../../shared.css';

function Results() {
  const { t } = useTranslation();
  const [elections, setElections] = useState([]);
  const [years, setYears] = useState([]);
  const [selectedYear, setSelectedYear] = useState(null);
  const [selectedElectionId, setSelectedElectionId] = useState(null);
  const [selectedElectionStatus, setSelectedElectionStatus] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [exporting, setExporting] = useState(false);

  useEffect(() => {
    const fetchElections = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await fetch(`${API_BASE}/elections`, {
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
    fetchElections();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!selectedElectionId || selectedElectionStatus !== 'ACTIVE') return;
    const interval = setInterval(() => {
      setSelectedElectionId((id) => id);
    }, 5000);
    return () => clearInterval(interval);
  }, [selectedElectionId, selectedElectionStatus]);

  const handleExportCsv = async (electionId) => {
    setExporting(true);
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE}/results/${electionId}/export`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!response.ok) throw new Error(t('common.somethingWrong'));
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `election-${electionId}-results.csv`;
      link.click();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      setError(err.message || t('common.somethingWrong'));
    } finally {
      setExporting(false);
    }
  };

  const filteredElections = elections.filter((e) => e.year === selectedYear);

  if (selectedElectionId) {
    return (
      <div className="page">
        <Navbar role="ADMIN" />
        <div className="content">
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
            <button className="btn-secondary" onClick={() => setSelectedElectionId(null)}>
              {t('pastResults.backToList')}
            </button>
            <button
              className="btn-secondary"
              onClick={() => handleExportCsv(selectedElectionId)}
              disabled={exporting}
            >
              {exporting ? t('results.exporting') : 'Export CSV'}
            </button>
          </div>
          <ElectionResults key={Date.now()} electionId={selectedElectionId} />
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <Navbar role="ADMIN" />
      <div className="content">
        <h1 className="page-title">{t('results.title')}</h1>
        <p className="page-subtitle">{t('results.subtitle')}</p>

        {error && <div className="alert-error">{error}</div>}
        {loading && <p>{t('common.loading')}</p>}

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
              <p className="list-row-title">
                {election.title}{' '}
                <span className={`badge ${election.status === 'ACTIVE' ? 'badge-active' : 'badge-closed'}`}>
                  {election.status}
                </span>
              </p>
              <p className="list-row-meta">{election.startDate} to {election.endDate}</p>
            </div>
            <button
              className="btn-secondary"
              onClick={() => {
                setSelectedElectionId(election.electionId);
                setSelectedElectionStatus(election.status);
              }}
            >
              {t('results.viewResults')}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Results;
