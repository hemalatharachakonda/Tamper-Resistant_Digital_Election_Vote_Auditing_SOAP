import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { API_BASE } from '../../config';
import Navbar from '../../components/Navbar';
import '../../shared.css';

function ElectionDetail() {
  const { t } = useTranslation();
  const { electionId } = useParams();
  const navigate = useNavigate();
  const [election, setElection] = useState(null);
  const [candidates, setCandidates] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [voting, setVoting] = useState(false);

  useEffect(() => {
    const fetchDetail = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await fetch(`${API_BASE}/elections/${electionId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!response.ok) throw new Error(t('common.somethingWrong'));
        const data = await response.json();
        setElection(data.election);
        setCandidates(data.candidates);
      } catch (err) {
        setError(err.message || t('common.somethingWrong'));
      } finally {
        setLoading(false);
      }
    };
    fetchDetail();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [electionId]);

  const handleCastVote = async (candidateId) => {
    setVoting(true);
    setError('');
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE}/votes`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ electionId, candidateId }),
      });
      if (!response.ok) throw new Error(t('electionDetail.alreadyVoted'));
      navigate('/vote-confirmation');
    } catch (err) {
      setError(err.message || t('common.somethingWrong'));
      setVoting(false);
    }
  };

  return (
    <div className="page">
      <Navbar role="VOTER" />
      <div className="content">
        {loading && <p>{t('common.loading')}</p>}
        {error && <div className="alert-error">{error}</div>}

        {election && (
          <>
            <p className="page-subtitle" style={{ marginBottom: 2 }}>{election.title}</p>
            <h1 className="page-title" style={{ marginBottom: 20 }}>{t('electionDetail.selectCandidate')}</h1>
          </>
        )}

        <div className="candidate-grid">
          {candidates.map((candidate) => (
            <div key={candidate.candidateId} className="candidate-card">
              <img
                src={candidate.photoUrl || 'https://via.placeholder.com/64'}
                alt={candidate.name}
                className="candidate-photo"
              />
              <p className="candidate-name">{candidate.name}</p>
              <p className="candidate-party">{candidate.party}</p>
              <button
                className="btn-primary"
                disabled={voting}
                onClick={() => handleCastVote(candidate.candidateId)}
              >
                {voting ? t('electionDetail.submitting') : t('electionDetail.castVote')}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ElectionDetail;
