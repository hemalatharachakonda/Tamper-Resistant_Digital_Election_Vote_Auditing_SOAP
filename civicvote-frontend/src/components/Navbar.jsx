import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from './LanguageSwitcher';
import './Navbar.css';

function Navbar({ role }) {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    navigate(role === 'ADMIN' ? '/admin/login' : '/login');
  };

  const adminLinks = [
    { to: '/admin/dashboard', label: t('navbar.dashboard') },
    { to: '/admin/create-election', label: t('navbar.createElection') },
    { to: '/admin/manage-elections', label: t('navbar.manageElections') },
    { to: '/admin/manage-voters', label: t('navbar.manageVoters') },
    { to: '/admin/results', label: t('navbar.results') },
  ];

  const voterLinks = [
    { to: '/home', label: t('navbar.home') },
    { to: '/past-results', label: t('navbar.pastResults') },
  ];

  const links = role === 'ADMIN' ? adminLinks : voterLinks;

  return (
    <nav className="navbar">
      <span className="navbar-brand">{role === 'ADMIN' ? t('navbar.brandAdmin') : t('navbar.brand')}</span>
      <div className="navbar-links">
        {links.map((link) => (
          <Link key={link.to} to={link.to} className="navbar-link">
            {link.label}
          </Link>
        ))}
        <LanguageSwitcher variant="navbar" />
        <button onClick={handleLogout} className="navbar-logout">{t('common.logOut')}</button>
      </div>
    </nav>
  );
}

export default Navbar;
