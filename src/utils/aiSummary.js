export const generateSummary = ({
  topLanguage,
  confidence,
  repoCount,
  followers
}) => {
  let role = "software development";

  if (["JavaScript", "TypeScript", "HTML", "CSS"].includes(topLanguage)) {
    role = "frontend development";
  } else if (["Python", "Java", "Node.js"].includes(topLanguage)) {
    role = "backend development";
  }

  let activity =
    repoCount >= 20
      ? "highly active"
      : repoCount >= 10
      ? "moderately active"
      : "less active";

  let popularity =
    followers >= 100
      ? "with strong community recognition"
      : followers >= 20
      ? "with growing community presence"
      : "with limited public exposure";

  return `This developer focuses on ${role} with strong ${topLanguage} skills. They demonstrate ${confidence.toLowerCase()} confidence through consistent project contributions and are ${activity} on GitHub ${popularity}.`;
};
