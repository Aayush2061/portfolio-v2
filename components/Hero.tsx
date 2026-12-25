import Image from "next/image";

export default function Hero() {
  return (
    <>
      <section className="hero wrap">
        <div className="hero-content">
          <div className="availability">
            <span className="status"></span> Open to software engineering
            opportunities
          </div>
          <h1>
            Building software
            <br />
            for <span>real people.</span>
          </h1>
          <p className="hero-intro">
            Hey, I&apos;m <strong>Aayush Bhandari.</strong> A final-year
            computer engineering student and full-stack developer from Nepal,
            building products across web, mobile and AI.
          </p>
          <div className="actions">
            <a className="button primary" href="#work">
              Explore my work
            </a>
            <a
              className="button outline"
              href="/resume.pdf"
              target="_blank"
              rel="noopener"
            >
              View résumé{" "}
              <svg
                className="icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                aria-hidden="true"
              >
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <path d="M14 2v6h6M8 13h8M8 17h5" />
              </svg>
            </a>
          </div>
          <div className="hero-links">
            <a
              href="https://github.com/Aayush2061"
              target="_blank"
              rel="noopener"
            >
              GitHub
            </a>
            <span></span>
            <a
              href="https://www.linkedin.com/in/aayush-bhandari-68b70933a/"
              target="_blank"
              rel="noopener"
            >
              LinkedIn
            </a>
            <span></span>
            <span>Kathmandu, Nepal</span>
          </div>
        </div>
        <figure className="hero-photo">
          <Image
            src="/me.webp"
            alt="Aayush outdoors in a snowy Himalayan mountain landscape"
            width={900}
            height={1200}
            preload
            unoptimized
          />
          <div className="photo-caption">
            <span>Beyond the keyboard</span>
            <strong>Always exploring.</strong>
          </div>
        </figure>
      </section>
      <section className="proof wrap" aria-label="Highlights">
        <div>
          <span>1,000+</span>
          <p>Jachao downloads</p>
        </div>
        <div>
          <span>Production</span>
          <p>Mobile apps & cloud APIs</p>
        </div>
        <div>
          <span>2027</span>
          <p>Expected engineering graduation</p>
        </div>
      </section>
    </>
  );
}
