import React from "react";
import "./ProfilePage.scss";
// import profilePic from "../../assets/profile.jpg"; // замени на путь к своему изображению

const ProfilePage = () => {
  return (
    <div className="profile">
      <div className="profile__container">
        {/* <img src={profilePic} alt="User" className="profile__avatar" /> */}

        <div className="profile__info">
          <h1 className="profile__name">
            Нурзамат <span className="profile__emoji">✨</span>
          </h1>
          <p className="profile__location">Кыргызстан</p>
          <p className="profile__bio">
            Frontend Developer / UI Designer, React, Tailwind, Figma
          </p>

          <div className="profile__actions">
            <button className="profile__btn primary">Связаться</button>
            <button className="profile__btn secondary">Подписаться</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
