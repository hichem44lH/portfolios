// pages/about.tsx
// ---------------------------------------------------------------
// PURPOSE: The About page — served at the "/about" route.
// SSR:     We use `getServerSideProps` to demonstrate server-side
//          rendering. The data is fetched on the server before
//          the page is sent to the browser. In a real app this
//          could be a database query or CMS API call.
// ---------------------------------------------------------------

import type { NextPage, GetServerSideProps } from 'next';
import Head from 'next/head';
import Image from 'next/image'; // Next.js Image component — handles lazy loading & optimization
import styles from '../styles/About.module.css';

// TypeScript interface for the props this page receives
interface AboutProps {
  yearsOfExperience: number;
  currentYear: number;
}

// The skills list — edit this to match your real skills
const SKILLS = [
  'TypeScript', 'React', 'Next.js', 'Node.js',
  'PostgreSQL', 'Tailwind CSS', 'Figma', 'Docker',
];

const About: NextPage<AboutProps> = ({ yearsOfExperience, currentYear }) => {
  return (
    <>
      <Head>
        <title>About — YourName</title>
      </Head>

      <div className={styles.page}>
        <h1 className={styles.pageTitle}>
          About <span>Me</span>
        </h1>
        <div className={styles.divider} />

        <div className={styles.grid}>
          {/* LEFT: Bio text and skills */}
          <div className={styles.bio}>
            {/* yearsOfExperience was calculated server-side */}
            <p>
              Hey! I&apos;m a full-stack developer with{' '}
              <strong>{yearsOfExperience}+ years</strong> of experience building
              modern web applications. I love turning complex problems into
              simple, elegant solutions.
            </p>
            <p>
              I specialize in React and Node.js ecosystems, with a strong eye
              for design and performance. Currently open to freelance projects
              and full-time opportunities.
            </p>
            <p className={styles.muted}>
              When I&apos;m not coding, you&apos;ll find me sketching UI concepts,
              exploring Tunis&apos;s coffee scene, or reading about design systems.
            </p>

            {/* Skills section */}
            <div className={styles.skills}>
              <h3>Tech I Work With</h3>
              <div className={styles.skillTags}>
                {SKILLS.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT: Profile image using Next.js Image component */}
          <div className={styles.imgBox}>
            {/*
              Next.js <Image> component:
              - `fill` makes it fill the parent container
              - `objectFit="cover"` crops to fit without stretching
              - Replace the src with your actual photo in /public/
              - priority loads the image eagerly (no lazy loading for above-fold images)
            */}
            <Image
             src="/diddy.jpg"    /* Put your photo at public/diddy.jpg */
              alt="Profile photo"
              fill
              style={{ objectFit: 'cover' }}
              priority
            />
          </div>
        </div>
      </div>
    </>
  );
};

// ---------------------------------------------------------------
// getServerSideProps — runs on the SERVER before each page render.
// The returned `props` are passed directly to the About component.
// This is Next.js's Server-Side Rendering (SSR) in action.
// ---------------------------------------------------------------
export const getServerSideProps: GetServerSideProps<AboutProps> = async () => {
  const currentYear = new Date().getFullYear();

  // Example of server-side computation (replace with DB/API call if needed)
  const startYear = 2020;
  const yearsOfExperience = currentYear - startYear;

  return {
    props: {
      yearsOfExperience,
      currentYear,
    },
  };
};

export default About;
