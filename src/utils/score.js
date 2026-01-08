export const calculateScore = (user, repos) => {
  const totalStars = repos.reduce(
    (sum, repo) => sum + repo.stargazers_count,
    0
  );

  return (
    user.followers * 2 +
    totalStars * 3 +
    user.public_repos
  );
};
