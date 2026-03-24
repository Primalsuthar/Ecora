import React from "react";
import "./Profile.css"; 

function Profile() {
  const user = {
    name: "Primal",
    avatarUrl: "/images/avatar_placeholder.png", // replace with real avatar
    level: 5,
    xp: 320,
    nextLevelXp: 500,
    ecoPoints: 890,
    badges: [
      { id: 1, name: "Tree Planter", icon: "🌳" },
      { id: 2, name: "Recycle Hero", icon: "♻️" },
      { id: 3, name: "Solar Champion", icon: "☀️" },
    ],
    completedLessons: 12,
  };

  const progress = Math.min(100, (user.xp / user.nextLevelXp) * 100);

  return (
    <div className="profile-card">
      {/* Avatar + Name */}
      <div className="profile-header">
        <img src={user.avatarUrl} alt="Avatar" className="avatar" />
        <h2 className="username">{user.name}</h2>
        <p className="user-title">Eco-Learner</p>
      </div>

      {/* Level & XP Progress */}
      <div className="xp-section">
        <div className="xp-info">
          <span>Level {user.level}</span>
          <span>{user.xp}/{user.nextLevelXp} XP</span>
        </div>
        <div className="xp-bar-bg">
          <div className="xp-bar-fill" style={{ width: `${progress}%` }}></div>
        </div>
      </div>

      {/* Eco Points & Completed Lessons */}
      <div className="stats-row">
        <div>
          <div className="stat-value">{user.ecoPoints}</div>
          <div className="stat-label">Eco-Points</div>
        </div>
        <div>
          <div className="stat-value completed">{user.completedLessons}</div>
          <div className="stat-label">Lessons Done</div>
        </div>
      </div>

      {/* Badges */}
      <div className="badges-section">
        <h3>Badges</h3>
        <div className="badges-row">
          {user.badges.map((b) => (
            <div key={b.id} className="badge-card">
              <div className="badge-icon">{b.icon}</div>
              <div className="badge-name">{b.name}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="buttons-row">
        <button className="edit-btn">Edit Profile</button>
        <button className="settings-btn">Settings</button>
      </div>
    </div>
  );
}

export default Profile;
