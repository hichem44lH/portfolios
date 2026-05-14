// pages/projects.tsx
// ---------------------------------------------------------------
// PURPOSE: Projects page — served at the "/projects" route.
// DATA:    Project data is defined here. In a real app you would
//          fetch this from an API or CMS using getServerSideProps
//          or getStaticProps.
// ---------------------------------------------------------------

import type { NextPage } from 'next';
import Head from 'next/head';
import Link from 'next/link';
import styles from '../styles/Projects.module.css';

// TypeScript interface for a single project object
interface Project {
  id: number;
  title: string;
  description: string;
  tech: string[];       // Array of technology names used
  liveUrl: string;      // Link to the live demo
  repoUrl: string;      // Link to the source code
}

// ---------------------------------------------------------------
// EDIT THIS ARRAY to add your real projects.
// Each object maps directly to one card in the grid.
// ---------------------------------------------------------------
const PROJECTS: Project[] = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    description:
      'A full-stack online store with cart, auth, and Stripe payments. Built with Next.js and PostgreSQL.',
    tech: ['Next.js', 'TypeScript', 'PostgreSQL', 'Stripe'],
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com',
  },
  {
    id: 2,
    title: 'Task Manager App',
    description:
      'A Kanban-style productivity app with drag-and-drop, real-time sync, and team collaboration.',
    tech: ['React', 'Node.js', 'Socket.io', 'MongoDB'],
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com',
  },
  {
    id: 3,
    title: 'Design System',
    description:
      'A component library of 40+ accessible UI components, documented with Storybook.',
    tech: ['React', 'TypeScript', 'Storybook', 'CSS Modules'],
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com',
  },
  {
    id: 4,
    title: 'Weather Dashboard',
    description:
      'Real-time weather visualization using OpenWeatherMap API with interactive charts.',
    tech: ['React', 'Chart.js', 'REST API', 'Vercel'],
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com',
  },
];

const Projects: NextPage = () => {
  return (
    <>
      <Head>
        <title>Projects — YourName</title>
      </Head>

      <div className={styles.page}>
        <h1 className={styles.pageTitle}>
          My <span>Projects</span>
        </h1>
        <div className={styles.divider} />

        {/* Responsive card grid — CSS handles the columns */}
        <div className={styles.grid}>
          {PROJECTS.map((project) => (
            <article key={project.id} className={styles.card}>
              {/* Project number badge */}
              <p className={styles.cardNum}>
                {String(project.id).padStart(2, '0')}
              </p>

              <h2 className={styles.cardTitle}>{project.title}</h2>
              <p className={styles.cardDesc}>{project.description}</p>

              {/* Technology tags */}
              <div className={styles.cardTech}>
                {project.tech.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>

              {/* External links open in a new tab */}
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.cardLink}
              >
                Live Demo →
              </a>
            </article>
          ))}
        </div>
      </div>
    </>
  );
};

export default Projects;
