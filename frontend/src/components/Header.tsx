import { Link } from "react-router-dom";
import "./Header.css";

export default function Header() {
  return (
    <header className="site-header">
      <Link to="/allTeams" className="site-header__brand">
        <img
          src="/public/logos/Premier-League-logo.png"
          alt="Logo Premier League"
          className="site-header__logo"
        />
        <span>Premier League — Toutes les équipes</span>
      </Link>
    </header>
  );
}
