const skillsList = [
  'React.js',
  'Node.js',
  'JavaScript (ES6+)',
  'MongoDB',
  'Express.js',
  'Tailwind CSS',
  'AWS (EC2, S3, Lambda)',
  'REST APIs',
  'Generative AI',
  'C++',
  'Python',
  'SQL',
  'Git & GitHub',
  'HTML5 & CSS3'
];

export default function Skills() {
  return (
    <section id="skills">
      <div className="gutter">
        <p className="eyebrow rv" data-rv>
          Technical Skills
        </p>
        <h2 className="rv" data-rv>
          My technical toolbox.
        </h2>
        <div className="cloud rv" data-rv>
          {skillsList.map((skill, index) => (
            <span
              key={index}
              className="chip"
              style={{ '--k': index }}
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
