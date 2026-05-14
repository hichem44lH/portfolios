// pages/index.tsx
// ---------------------------------------------------------------
// PURPOSE: The Home page — served at the "/" route automatically
//          by Next.js file-based routing.
// ROUTING: Because this file is named `index.tsx` inside `pages/`,
//          Next.js serves it at yourdomain.com/
// ---------------------------------------------------------------

import type { NextPage } from 'next'; // TypeScript type for a Next.js page
import Head from 'next/head';         // Injects content into the <head> tag (title, meta)
import Link from 'next/link';
import styles from '../styles/Home.module.css';

const Home: NextPage = () => {
  return (
    <>
      {/* Head sets the browser tab title and SEO meta tags */}
      <Head>
        <title>YourName — Portfolio</title>
        <meta name="description" content="Full-stack developer portfolio" />
      </Head>

      <section className={styles.hero}>
        {/* Small badge above the heading */}
        <span className={styles.tag}>Available for work</span>

        {/* Main headline — uses CSS clamp() for responsive sizing */}
        <h1 className={styles.heading}>
          Creative<br /><em>Developer</em><br />&amp; Designer.
        </h1>

        {/* Short description */}
        <p className={styles.sub}>
          I build fast, accessible, and beautiful web experiences.
          Based in Tunis — working globally.
        </p>

        {/* Call-to-action buttons — Link does client-side navigation */}
        <div className={styles.cta}>
          <Link href="/projects">
            <button className={styles.btnPrimary}>View Projects</button>
          </Link>
          <Link href="/contact">
            <button className={styles.btnOutline}>Get In Touch</button>
          </Link>
        </div>
      </section>
    </>
  );
};

export default Home;
