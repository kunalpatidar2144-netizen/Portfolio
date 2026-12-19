export default function Hero({ name = 'Kunal Patidar' }) {
  const fullHeading = `Hi, I am ${name}`;
  const lines = ['Hi, I am', name];

  let charIndex = 0;

  return (
    <div className="gutter" id="hero">
      <div className="hero">
        <span className="status">
          <i />
          Open to Opportunities &amp; Projects
        </span>
        <h1 aria-label={fullHeading}>
          {lines.map((line, lineIdx) => (
            <span key={lineIdx} className="hero-line">
              {line.split(' ').map((word, wordIdx, wordsArr) => (
                <span key={wordIdx} className="hero-word">
                  {word.split('').map((char, cIdx) => {
                    const currentIdx = charIndex++;
                    return (
                      <span
                        key={cIdx}
                        className="ch"
                        style={{ '--i': currentIdx }}
                        aria-hidden="true"
                      >
                        {char}
                      </span>
                    );
                  })}
                  {wordIdx < wordsArr.length - 1 ? '\u00A0' : ''}
                </span>
              ))}
            </span>
          ))}
        </h1>
        <p className="sub">Software Engineer &amp; Full-Stack Developer</p>
        <p className="lede">
          Passionate about building responsive, full-stack web applications, integrating AI-driven features with the MERN stack, and architecting scalable cloud infrastructure on AWS.
        </p>
        <div className="cta">
          <a className="btn primary" href="#work">
            Explore My Work
          </a>
          <a className="btn" href="#contact">
            Get in Touch
          </a>
        </div>
        <div className="hint">
          <i />
          Scroll to explore
        </div>
      </div>
    </div>
  );
}
