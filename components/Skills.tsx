export default function Skills() {
  return (
    <div className="skills" id="skills">
      <p className="eyebrow">MY TOOLKIT</p>
      <h3>What I work with.</h3>
      <div className="skill-row">
        <h4>Languages</h4>
        <p>Python · JavaScript · TypeScript · C/C++</p>
      </div>
      <div className="skill-row">
        <h4>Frontend & mobile</h4>
        <p>React · Next.js · React Native · Tailwind CSS</p>
      </div>
      <div className="skill-row">
        <h4>Backend & data</h4>
        <p>
          FastAPI · Flask · Express · Node.js · PostgreSQL · MongoDB ·
          SQLAlchemy
        </p>
      </div>
      <div className="skill-row">
        <h4>AI & infrastructure</h4>
        <p>Gemini API · Tool calling · Docker · pytest · Google Cloud · Git</p>
      </div>
    </div>
  );
}
