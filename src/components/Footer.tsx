import { profile } from '../data';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>© {new Date().getFullYear()} {profile.name}. Built with React & TypeScript.</p>
        <a href="#home" className="to-top" aria-label="Back to top">↑</a>
      </div>
    </footer>
  );
}
