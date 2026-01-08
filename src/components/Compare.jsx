import { useState } from "react";
import ProfileCard from "./ProfileCard";
import Loader from "./Loader";
import { analyzeLanguages } from "../utils/analyze";
import { calculateScore } from "../utils/score";

function Compare() {
  const [user1, setUser1] = useState("");
  const [user2, setUser2] = useState("");
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchUser = async (username) => {
    const userRes = await fetch(
      `https://api.github.com/users/${username}`
    );
    const repoRes = await fetch(
      `https://api.github.com/users/${username}/repos?per_page=100`
    );

    return {
      user: await userRes.json(),
      repos: await repoRes.json()
    };
  };

  const handleCompare = async () => {
    setLoading(true);

    const d1 = await fetchUser(user1);
    const d2 = await fetchUser(user2);

    const score1 = calculateScore(d1.user, d1.repos);
    const score2 = calculateScore(d2.user, d2.repos);

    setData([
      { ...d1, score: score1 },
      { ...d2, score: score2 }
    ]);

    setLoading(false);
  };

  return (
    <div>
      <h2>🆚 Compare Developers</h2>

      <input
        placeholder="GitHub user 1"
        onChange={(e) => setUser1(e.target.value)}
      />
      <input
        placeholder="GitHub user 2"
        onChange={(e) => setUser2(e.target.value)}
      />

      <button onClick={handleCompare}>Compare</button>

      {loading && <Loader />}

      <div className="compare">
        {data.map((dev, index) => {
  const skill = analyzeLanguages(dev.repos);

  return (
    <ProfileCard
      key={dev.user.id}
      user={dev.user}
      score={dev.score}
      skill={skill}
      isWinner={dev.score > data[1 - index].score}
    />
  );
})}
          
      </div>
    </div>
  );
}

export default Compare;
