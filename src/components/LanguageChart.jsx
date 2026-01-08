import { analyzeLanguages } from "../utils/analyze";

function LanguageChart({ repos }) {
  const data = analyzeLanguages(repos);

  return (
    <div className="card">
      <h3>🧠 Language Usage</h3>
      {Object.keys(data).map((lang) => (
        <p key={lang}>
          {lang}: {data[lang]} repos
        </p>
      ))}
    </div>
  );
}

export default LanguageChart;
