import { NavLink } from "react-router-dom";
import "./Header.scss";

const Header = () => {
  return (
    <header className="header">
      <div className="header__container">
        {/* ЛОГОТИП */}
        <NavLink to="/">
          <div className="header__logo">Нурзамат</div>
        </NavLink>

        {/* КНОПКА ПРОФИЛЯ */}
        <NavLink to="/profile">
          <button className="header__profile-btn">Профиль</button>
        </NavLink>
      </div>
    </header>
  );
};

export default Header;
