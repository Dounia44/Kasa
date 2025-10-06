import { NavLink, useLocation } from 'react-router';
import logo from '../../assets/icones/logo.svg';
import './Header.scss';

function Header() {
  const location = useLocation();
  const isHome = location.pathname === '/';
  return (
    <header className="header container">
      {isHome ? (
        <h1>
          <img src={logo} alt="Logo Kasa" className="header__logo" />
        </h1>
      ) : (
        <NavLink to="/" className="header__logo-link">
          <img src={logo} alt="Logo Kasa" className="header__logo" />
        </NavLink>
      )}
      <nav className="header__nav">
        <NavLink className="header__link" to="/" end>
          Accueil
        </NavLink>
        <NavLink className="header__link" to="/about">
          A Propos
        </NavLink>
      </nav>
    </header>
  );
}
export default Header;
