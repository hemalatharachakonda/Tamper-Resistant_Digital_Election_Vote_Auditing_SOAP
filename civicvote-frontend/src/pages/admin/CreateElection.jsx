import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { API_BASE } from '../../config';
import Navbar from '../../components/Navbar';
import '../../shared.css';

function CreateElection() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [electionType, setElectionType] = useState('ORGANIZATION');
  const [state, setState] = useState('');
  const [organization, setOrganization] = useState('');
  const [city, setCity] = useState('');

  const [candidates, setCandidates] = useState([{ name: '', party: '' }]);

  const handleCandidateChange = (index, field, value) => {
    const updated = [...candidates];
    updated[index][field] = value;
    setCandidates(updated);
  };

  const addCandidateRow = () => {
    setCandidates([...candidates, { name: '', party: '' }]);
  };

  const removeCandidateRow = (index) => {
    setCandidates(candidates.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const token = localStorage.getItem('token');

      const payload = {
        title,
        description,
        startTime, // e.g. "2026-09-20T09:00"
        endTime,
        electionType,
        state: state || null,
        organization: electionType === 'ORGANIZATION' ? organization : null,
        city: electionType === 'ORGANIZATION' ? city : null,
        candidates: candidates.map(({ name, party }) => ({ name, party })),
      };

      const response = await fetch(`${API_BASE}/elections`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) throw new Error(t('common.somethingWrong'));
      setSuccess(t('createElection.success'));
      setTimeout(() => navigate('/admin/manage-elections'), 1200);
    } catch (err) {
      setError(err.message || t('common.somethingWrong'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <Navbar role="ADMIN" />
      <div className="content">
        <h1 className="page-title">{t('createElection.title')}</h1>
        <p className="page-subtitle">{t('createElection.subtitle')}</p>

        {error && <div className="alert-error">{error}</div>}
        {success && <div className="alert-success">{success}</div>}

        <form onSubmit={handleSubmit}>
          <div className="card" style={{ marginBottom: 20 }}>
            <div className="form-group">
              <label>{t('createElection.electionTitle')}</label>
              <input value={title} onChange={(e) => setTitle(e.target.value)} required />
            </div>

            <div className="form-group">
              <label>{t('createElection.electionType') || 'Election Type'}</label>
              <select value={electionType} onChange={(e) => setElectionType(e.target.value)}>
                <option value="ORGANIZATION">{t('createElection.typeOrganization') || 'Organization'}</option>
                <option value="POLITICAL">{t('createElection.typePolitical') || 'Political (State)'}</option>
              </select>
            </div>

            <div className="form-group">
              <label>{t('createElection.state') || 'State'}</label>
              <input value={state} onChange={(e) => setState(e.target.value)} required />
            </div>

            {electionType === 'ORGANIZATION' && (
              <>
                <div className="form-group">
                  <label>{t('createElection.city') || 'City'}</label>
                  <input value={city} onChange={(e) => setCity(e.target.value)} required />
                </div>
                <div className="form-group">
                  <label>{t('createElection.organization') || 'Organization'}</label>
                  <input value={organization} onChange={(e) => setOrganization(e.target.value)} required />
                </div>
              </>
            )}

            <div className="form-group">
              <label>{t('createElection.startDate')}</label>
              <input
                type="datetime-local"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>{t('createElection.endDate')}</label>
              <input
                type="datetime-local"
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>{t('createElection.description')}</label>
              <textarea rows={3} value={description} onChange={(e) => setDescription(e.target.value)} />
            </div>
          </div>

          <div className="card" style={{ marginBottom: 20 }}>
            <p className="list-row-title">{t('createElection.candidates')}</p>

            {candidates.map((candidate, index) => (
              <div key={index} className="card" style={{ marginBottom: 12, background: 'var(--color-bg)' }}>
                <div className="form-group">
                  <label>{t('createElection.candidateName')}</label>
                  <input
                    value={candidate.name}
                    onChange={(e) => handleCandidateChange(index, 'name', e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>{t('createElection.partyName')}</label>
                  <input
                    value={candidate.party}
                    onChange={(e) => handleCandidateChange(index, 'party', e.target.value)}
                  />
                </div>
                {candidates.length > 1 && (
                  <button type="button" className="btn-secondary" onClick={() => removeCandidateRow(index)}>
                    {t('common.remove') || 'Remove'}
                  </button>
                )}
              </div>
            ))}

            <button type="button" className="btn-secondary" onClick={addCandidateRow}>
              {t('createElection.addCandidate') || 'Add Candidate'}
            </button>
          </div>

          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? t('common.loading') : t('createElection.submit') || 'Create Election'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default CreateElection;
