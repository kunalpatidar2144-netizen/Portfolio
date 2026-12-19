const CURRENT_YEAR = new Date().getFullYear();

export default function Footer({ name = 'Kunal Patidar' }) {
  return (
    <footer>
      <div className="gutter">
        <span>&copy; {CURRENT_YEAR} {name}. All rights reserved.</span>
        <span>Built with React, Vite &amp; Three.js</span>
      </div>
    </footer>
  );
}
