// components/Navbar.tsx
// ---------------------------------------------------------------
// PURPOSE: Shared navigation bar rendered on every page via _app.tsx
// ROUTING: Uses Next.js `useRouter` to detect the current page
//          and highlight the active link with a special CSS class.
// ---------------------------------------------------------------

import Link from 'next/link';          // Next.js Link = client-side navigation (no full page reload)
import { useRouter } from 'next/router'; // Gives us the current route path
import styles from '../styles/Navbar.module.css';

// Define the nav links in one place — easy to add/remove pages
const NAV_LINKS = [
  { href: '/',         label: 'Home'     },
  { href: '/about',    label: 'About'    },
  { href: '/projects', label: 'Projects' },
  { href: '/contact',  label: 'Contact'  },
];

const Navbar = () => {
  // `pathname` is the current URL path, e.g. "/about"
  const { pathname } = useRouter();

  return (
    <nav className={styles.nav}>
      {/* Brand / logo — clicking always goes home */}
      <Link href="/" className={styles.logo}>
        YourName<span style={{ color: 'var(--text)' }}>.</span>
      </Link>

      {/* Navigation links */}
      <ul className={styles.links}>
        {NAV_LINKS.map(({ href, label }) => (
          <li key={href}>
            <Link
              href={href}
              // Conditionally apply the .active CSS class when this link matches current page
              className={pathname === href ? styles.active : ''}
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;
