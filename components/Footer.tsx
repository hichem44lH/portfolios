// components/Footer.tsx
// ---------------------------------------------------------------
// PURPOSE: Simple footer shown on every page via _app.tsx
// ---------------------------------------------------------------

import styles from '../styles/Footer.module.css';

const Footer = () => {
  const year = new Date().getFullYear(); // Always shows the current year

  return (
    <footer className={styles.footer}>
      <span>
        © {year} <b>YourName</b> — Built with Next.js
      </span>
      <span>Designed & coded by me.</span>
    </footer>
  );
};

export default Footer;
