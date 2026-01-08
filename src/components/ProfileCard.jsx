import { generateSummary } from "../utils/aiSummary";

function ProfileCard({ user, score, skill, isWinner }) {
  const summary = generateSummary({
    topLanguage: skill.topLanguage,
    confidence: skill.confidence,
    repoCount: user.public_repos,
    followers: user.followers
  });

  return (
    <div className={`card ${isWinner ? "winner" : ""}`}>
      {isWinner && <div className="badge">🏆 Winner</div>}

      <img src={user.avatar_url} alt="avatar" />
      <h3>{user.login}</h3>

      {/* ✅ NEW FEATURE */}
      <p className="summary">🧠 {summary}</p>

      {/* Existing content stays */}
      <p>Repos: {user.public_repos}</p>
      <p>Followers: {user.followers}</p>
      <p>Top Skill: {skill.topLanguage}</p>
      <p>Confidence: {skill.confidence}</p>
      <p className="score">Score: {score}</p>
    </div>
  );
}

export default ProfileCard;
