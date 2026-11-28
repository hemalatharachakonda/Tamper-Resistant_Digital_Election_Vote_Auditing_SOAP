import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { API_BASE } from '../config';
import '../shared.css';

function ElectionResults({ electionId }) {
  const { t } = useTranslation();
  const [results, setResults] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResults = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await fetch(`${API_BASE}/results/${electionId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!response.ok) throw new Error(t('common.somethingWrong'));
        const data = await response.json();
        setResults(data);
      } catch (err) {
        setError(err.message || t('common.somethingWrong'));
      } finally {
        setLoading(false);
      }
    };
    fetchResults();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [electionId]);

  if (loading) return <p>{t('common.loading')}</p>;
  if (error) return <div className="alert-error">{error}</div>;
  if (!results) return null;

  const topVoteCount = Math.max(...results.candidates.map((c) => c.voteCount), 0);

  return (
    <div>
      <p className="page-subtitle" style={{ marginBottom: 2 }}>{results.title}</p>
      <h1 className="page-title" style={{ marginBottom: 4 }}>{t('results.title')}</h1>
      <p className="page-subtitle">
        {t('results.turnout')}: {results.votesCast} / {results.eligibleVoters} {t('results.eligibleVoters')}
        {' '}({results.eligibleVoters > 0 ? Math.round((results.votesCast / results.eligibleVoters) * 100) : 0}%)
      </p>

      {results.candidates.map((candidate) => (
        <div key={candidate.candidateId} className="list-row">
          <div>
            <p className="list-row-title">
              {candidate.name}
              {candidate.voteCount === topVoteCount && topVoteCount > 0 && (
                <span className="badge badge-active" style={{ marginLeft: 8 }}>{t('results.leading')}</span>
              )}
            </p>
            <p className="list-row-meta">{candidate.party}</p>
          </div>
          <p className="list-row-title" style={{ margin: 0 }}>{candidate.voteCount} {t('results.votes')}</p>
        </div>
      ))}
    </div>
  );
}

export default ElectionResults;
