import { useState } from 'react';
import CertificateModal from './CertificateModal';

const experiences = [
  {
    period: 'June 2025 – July 2025',
    role: 'AWS Trainee · Amazon Web Services',
    description:
      'Designed and deployed scalable cloud infrastructure using AWS services including EC2, S3, IAM, VPC, Lambda, and CloudFormation. Mastered cloud security, resource management, and infrastructure automation.',
    delay: '0s'
  },
  {
    period: '2022 – 2026',
    role: 'B.Tech in Computer Science & Engineering · Medi-Caps University',
    description:
      'Pursuing B.Tech CSE (Current CGPA: 7.51) in Indore, MP. Building core strengths in Data Structures, Object-Oriented Programming, Database Systems, Web Architectures, and Cloud Computing.',
    delay: '.08s'
  }
];

const certifications = [
  {
    id: 'genai-nasscom',
    type: 'edudron',
    title: 'Generative AI — Skill-Based Project & Training',
    shortIssuer: 'NASSCOM · IBM',
    issuer: 'NASSCOM, Datagami & IBM Gold Partner',
    issueDate: 'April 01, 2026 – May 01, 2026',
    cardDate: 'May 2026',
    hours: '80 hours',
    certNumber: 'EDU-2026-Q9KZ3',
    verifyUrl: 'https://lms.edudron.com/verify/EDU-2026-Q9KZ3',
    verifyLabel: 'Verify Certificate on EduDron ↗',
    description:
      'Successfully completed the 80-hour Skill-Based Project and structured practical training in Generative AI conducted by Datagami in collaboration with NASSCOM and IBM Gold Partner.',
    skills: ['Generative AI', 'Large Language Models', 'Prompt Engineering', 'RAG Systems', 'AI Applications']
  },
  {
    id: 'devops-nasscom',
    type: 'edudron',
    title: 'DevOps Foundation — Skill-Based Project & Training',
    shortIssuer: 'NASSCOM · IBM',
    issuer: 'NASSCOM, Datagami & IBM Gold Partner',
    issueDate: 'February 28, 2026 – March 30, 2026',
    cardDate: 'Mar 2026',
    hours: '80 hours',
    certNumber: 'EDU-2026-3SM99',
    verifyUrl: 'https://lms.edudron.com/verify/EDU-2026-3SM99',
    verifyLabel: 'Verify Certificate on EduDron ↗',
    description:
      'Successfully completed the 80-hour Skill-Based Project and structured practical training in DevOps Foundation, covering CI/CD workflows, automation, containerization, and deployment pipelines.',
    skills: ['DevOps Foundation', 'CI/CD Pipelines', 'Automation', 'Cloud Deployment', 'Version Control']
  },
  {
    id: 'agentic-ai-nasscom',
    type: 'edudron',
    title: 'Agentic AI — Skill-Based Project & Training',
    shortIssuer: 'NASSCOM · IBM',
    issuer: 'NASSCOM, Datagami & IBM Gold Partner',
    issueDate: 'January 27, 2026 – February 27, 2026',
    cardDate: 'Feb 2026',
    hours: '80 hours',
    certNumber: 'EDU-2026-D2GYJ',
    verifyUrl: 'https://lms.edudron.com/verify/EDU-2026-D2GYJ',
    verifyLabel: 'Verify Certificate on EduDron ↗',
    description:
      'Successfully completed the 80-hour Skill-Based Project and structured practical training in Agentic AI, building autonomous multi-step AI workflows, tool-calling agents, and intelligent systems.',
    skills: ['Agentic AI', 'Autonomous Agents', 'Tool Calling', 'AI Workflows', 'Reasoning Systems']
  },
  {
    id: 'aws-arch',
    type: 'aws',
    title: 'AWS Academy Graduate - AWS Academy Cloud Architecting',
    shortIssuer: 'AWS Academy',
    issuer: 'Amazon Web Services (AWS) Academy',
    issueDate: '07/03/2025',
    cardDate: '07/03/2025',
    hours: '60 hours',
    verifyUrl: 'https://www.credly.com/go/iDmzAf6p',
    verifyLabel: 'Verify Digital Badge on Credly ↗',
    description:
      'Validated in-depth understanding of architectures covering AWS compute, VPC networking, storage, database services, high availability, resilience, fault tolerance, and security best practices.',
    skills: ['AWS VPC', 'EC2 & S3', 'Auto Scaling', 'CloudFormation', 'IAM Security', 'Resilient Architectures']
  },
  {
    id: 'aws-found',
    type: 'aws',
    title: 'AWS Academy Graduate - AWS Academy Cloud Foundations',
    shortIssuer: 'AWS Academy',
    issuer: 'Amazon Web Services (AWS) Academy',
    issueDate: '06/19/2025',
    cardDate: '06/19/2025',
    hours: '20 hours',
    verifyUrl: 'https://www.credly.com/go/H5jfpQJC',
    verifyLabel: 'Verify Digital Badge on Credly ↗',
    description:
      'Validated fundamental knowledge of cloud computing concepts, AWS core cloud services, security, architecture, pricing models, and cloud support infrastructure.',
    skills: ['Cloud Computing', 'AWS Core Services', 'Cloud Economics', 'Security & Compliance', 'Global Infrastructure']
  }
];

export default function Experience() {
  const [selectedCert, setSelectedCert] = useState(null);

  return (
    <section id="experience">
      <div className="gutter">
        <p className="eyebrow rv" data-rv>
          Experience &amp; Education
        </p>
        <h2 className="rv" data-rv>
          Where I've been.
        </h2>
        <ol className="tl">
          {experiences.map((exp, idx) => (
            <li
              key={idx}
              className="glass rv"
              data-rv
              style={{ '--d': exp.delay }}
            >
              <time>{exp.period}</time>
              <h3>{exp.role}</h3>
              <p>{exp.description}</p>
            </li>
          ))}
        </ol>

        {/* Certifications Subsection */}
        <div id="certificates" style={{ marginTop: '3.5rem', scrollMarginTop: '6rem' }}>
          <p className="eyebrow rv" data-rv>
            Verified Credentials
          </p>
          <h2 className="rv" data-rv style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', marginBottom: '0.8rem' }}>
            Certifications &amp; Badges.
          </h2>
          <p className="rv" data-rv style={{ color: 'var(--muted)', marginBottom: '1.5rem', fontSize: '0.9375rem' }}>
            Click on any certificate to inspect completion details and official verification:
          </p>
          <div className="cert-grid">
            {certifications.map((cert) => (
              <div
                key={cert.id}
                role="button"
                tabIndex={0}
                className="cert-card glass"
                onClick={() => setSelectedCert(cert)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedCert(cert);
                  }
                }}
              >
                <div className="cert-card-badge">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="24" height="24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                </div>
                <div className="cert-card-info">
                  <span className="cert-card-issuer">
                    {cert.shortIssuer} · {cert.cardDate}
                  </span>
                  <h3 className="cert-card-title">{cert.title}</h3>
                  <div className="cert-card-action">
                    <span>View Certificate Details</span>
                    <span className="arrow">↗</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {selectedCert && (
        <CertificateModal cert={selectedCert} onClose={() => setSelectedCert(null)} />
      )}
    </section>
  );
}
