import { NavLink } from 'react-router';
import logo from '../../assets/icones/logo.svg';
import './Header.scss';
function Header() {
  return (
    <header className="header container">
      <NavLink to="/" className="header__logo-link">
        <img src={logo} alt="Logo Kasa" className="header__logo" />
      </NavLink>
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
