import Skills from "./Skills";

export default function About() {
  return (
    <section className="wrap section about" id="about">
      <div className="about-story">
        <p className="eyebrow">A LITTLE ABOUT ME</p>
        <h2>
          Curiosity is my
          <br />
          starting point.
        </h2>
        <p>
          I started programming in high school, experimenting with Python and C.
          I won an inter-college coding competition and went on to study
          computer engineering at IOE.
        </p>
        <p>
          Building Jachao taught me that software isn&apos;t finished when the
          code works. Understanding real users, maintaining systems, and
          improving a product matters just as much. I&apos;m now exploring
          agentic AI and robust backend systems.
        </p>
        <div className="achievements">
          <div>
            <strong>District topper</strong>
            <span>Grade XII Science</span>
          </div>
          <div>
            <strong>Coding competition winner</strong>
            <span>Inter-college event</span>
          </div>
        </div>
      </div>
      <Skills />
    </section>
  );
}
