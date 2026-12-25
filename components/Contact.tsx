import CopyEmail from "./CopyEmail";

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="wrap contact-inner">
        <div>
          <p className="eyebrow">LET&apos;S CONNECT</p>
          <h2>
            Have something
            <br />
            worth building?
          </h2>
          <p>
            I&apos;m looking for internship and junior software engineering
            opportunities. Let&apos;s talk about what we could build together.
          </p>
          <a
            className="button light"
            href="mailto:aayushbhandari6789@gmail.com"
          >
            Send me an email
          </a>
        </div>
        <div className="contact-links">
          <div>
            <span>Email</span>
            <a href="mailto:aayushbhandari6789@gmail.com">
              aayushbhandari6789@gmail.com
            </a>
            <CopyEmail />
          </div>
          <div>
            <span>GitHub</span>
            <a
              href="https://github.com/Aayush2061"
              target="_blank"
              rel="noopener"
            >
              Aayush2061
            </a>
          </div>
          <div>
            <span>LinkedIn</span>
            <a
              href="https://www.linkedin.com/in/aayush-bhandari-68b70933a/"
              target="_blank"
              rel="noopener"
            >
              Aayush Bhandari
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
