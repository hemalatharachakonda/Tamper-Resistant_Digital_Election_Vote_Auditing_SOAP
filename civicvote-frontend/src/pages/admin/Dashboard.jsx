import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { API_BASE } from '../../config';
import Navbar from '../../components/Navbar';
import '../../shared.css';

function Dashboard() {
  const { t } = useTranslation();
  const [stats, setStats] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await fetch(`${API_BASE}/elections/dashboard/stats`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!response.ok) throw new Error(t('common.somethingWrong'));
        const data = await response.json();
        setStats(data);
      } catch (err) {
        setError(err.message || t('common.somethingWrong'));
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const cards = stats
    ? [
        { label: t('dashboard.upcoming'), value: stats.upcomingCount },
        { label: t('dashboard.active'), value: stats.activeCount },
        { label: t('dashboard.closed'), value: stats.closedCount },
        { label: t('dashboard.voters'), value: stats.voterCount },
      ]
    : [];

  return (
    <div className="page">
      <Navbar role="ADMIN" />
      <div className="content">
        <h1 className="page-title">{t('dashboard.title')}</h1>
        <p className="page-subtitle">{t('dashboard.subtitle')}</p>

        {error && <div className="alert-error">{error}</div>}
        {loading && <p>{t('common.loading')}</p>}

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 14 }}>
          {cards.map((card) => (
            <div key={card.label} className="card">
              <p className="list-row-meta" style={{ margin: '0 0 6px' }}>{card.label}</p>
              <p className="page-title" style={{ fontSize: 26, margin: 0 }}>{card.value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
