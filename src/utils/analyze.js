export const analyzeLanguages = (repos) => {
  const map = {};

  repos.forEach((repo) => {
    if (repo.language) {
      map[repo.language] = (map[repo.language] || 0) + 1;
    }
  });

  let topLanguage = "N/A";
  let maxCount = 0;

  for (let lang in map) {
    if (map[lang] > maxCount) {
      maxCount = map[lang];
      topLanguage = lang;
    }
  }

  let confidence = "Low";

  if (maxCount >= 10) confidence = "High";
  else if (maxCount >= 5) confidence = "Medium";

  return {
    topLanguage,
    confidence,
    count: maxCount
  };
};
