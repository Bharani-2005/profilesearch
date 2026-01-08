function RepoList({ repos }) {
  const topRepos = [...repos]
    .sort((a, b) => b.stargazers_count - a.stargazers_count)
    .slice(0, 5);

  return (
    <div className="card">
      <h3>⭐ Top Repositories</h3>
      {topRepos.map((repo) => (
        <p key={repo.id}>
          {repo.name} ⭐ {repo.stargazers_count}
        </p>
      ))}
    </div>
  );
}

export default RepoList;
