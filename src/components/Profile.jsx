import PageWrapper from "../components/PageWrapper";

function Profile({ user }) {
  return (
    
    <div className="card">
      <img src={user.avatar_url} alt="profile" />
      <h2>{user.name || "No Name"}</h2>
      <p>@{user.login}</p>
      <p>{user.bio}</p>

      <div className="stats">
        <span>Repos: {user.public_repos}</span>
        <span>Followers: {user.followers}</span>
        <span>Following: {user.following}</span>
      </div>

      <a href={user.html_url} target="_blank">
        View Profile
      </a>
    </div>
  );
}

export default Profile;
