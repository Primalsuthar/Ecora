import React from "react";
import "./Score.css"; 

export default function Score() {
  const userStats = { level: 5, xp: 320, nextLevelXP: 500, badges: 12, ecoScore: 89 };
  const leaderboard = [
    { name: "Aarav", score: 980, rank: 1 },
    { name: "Siya", score: 920, rank: 2 },
    { name: "Primal", score: 880, rank: 3 },
    { name: "Rohan", score: 830, rank: 4 },
  ];

  const progress = (userStats.xp / userStats.nextLevelXP) * 100;

  return (
    <div className="score-container">
      {/* Header */}
      <div className="score-title">
        🌿 Ecora Dashboard
      </div>

      {/* Stats Grid */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">🏆</div>
          <div className="stat-name">Level</div>
          <div className="stat-value">{userStats.level}</div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">⭐</div>
          <div className="stat-name">XP</div>
          <div className="progress-bar-bg">
            <div className="progress-bar-fill" style={{ width: `${progress}%` }}></div>
          </div>
          <div className="progress-text">{userStats.xp}/{userStats.nextLevelXP} XP</div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">🎖️</div>
          <div className="stat-name">Badges</div>
          <div className="stat-value">{userStats.badges}</div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">🍃</div>
          <div className="stat-name">Eco Score</div>
          <div className="stat-value">{userStats.ecoScore}%</div>
        </div>
      </div>

      {/* Leaderboard */}
      <div className="leaderboard-card">
        <div className="leaderboard-title">🏆 Leaderboard</div>
        <table className="leaderboard-table">
          <thead>
            <tr>
              <th>Rank</th>
              <th>Player</th>
              <th>Score</th>
            </tr>
          </thead>
          <tbody>
            {leaderboard.map((player, idx) => (
              <tr key={idx}>
                <td>{player.rank}</td>
                <td>{player.name}</td>
                <td>{player.score}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
