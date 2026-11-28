import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Navbar from '../../components/Navbar';
import '../../shared.css';

function VoteConfirmation() {
  const { t } = useTranslation();
  return (
    <div className="page">
      <Navbar role="VOTER" />
      <div className="content" style={{ textAlign: 'center', paddingTop: 60 }}>
        <div className="card" style={{ maxWidth: 360, margin: '0 auto' }}>
          <h1 className="page-title">{t('voteConfirmation.title')}</h1>
          <p className="page-subtitle">{t('voteConfirmation.message')}</p>
          <Link to="/home" className="btn-primary" style={{ display: 'inline-block', textDecoration: 'none' }}>
            {t('voteConfirmation.backHome')}
          </Link>
        </div>
      </div>
    </div>
  );
}

export default VoteConfirmation;
