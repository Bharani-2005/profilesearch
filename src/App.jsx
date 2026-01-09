import { useState } from "react";
import SearchByName from "./components/SearchByName";
import ProfileCard from "./components/ProfileCard";
import { analyzeLanguages } from "./utils/analyze";
import { calculateScore } from "./utils/score";
import Loader from "./components/Loader";
import { FaGithub } from "react-icons/fa";

function App() {
  const [selectedUser, setSelectedUser] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchProfile = async (username) => {
    setLoading(true);
    try {
      const userRes = await fetch(`https://api.github.com/users/${username}`);
      const repoRes = await fetch(
        `https://api.github.com/users/${username}/repos?per_page=100`
      );

      const userData = await userRes.json();
      const repoData = await repoRes.json();

      setSelectedUser(userData);
      setRepos(repoData);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <h1 className="title">
  <FaGithub className="github-logo" />
  GitHub Analyzer (Search By Name)
</h1>

   
   
      <SearchByName onSelect={fetchProfile} />

      {loading && <Loader />}

      {selectedUser && (
        <ProfileCard
          user={selectedUser}
          score={calculateScore(selectedUser, repos)}
          skill={analyzeLanguages(repos)}
          isWinner={false}
        />
      )}
    </div>
  );
}

export default App;
