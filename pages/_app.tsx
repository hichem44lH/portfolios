// pages/_app.tsx
// ---------------------------------------------------------------
// PURPOSE: This is Next.js's global app wrapper.
//          Every page component is passed through here.
//          We use it to:
//            1. Import global CSS (only allowed here in Next.js)
//            2. Wrap every page with the shared Navbar and Footer
// ---------------------------------------------------------------

import type { AppProps } from 'next/app'; // TypeScript type for Next.js app props
import '../styles/globals.css';           // Global styles — imported ONCE here
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

// `Component` = the current page being visited (e.g. Home, About...)
// `pageProps`  = any props that page needs (from getServerSideProps etc.)
export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      {/* Navbar appears at the top of every page */}
      <Navbar />

      {/* Render the current page */}
      <main>
        <Component {...pageProps} />
      </main>

      {/* Footer appears at the bottom of every page */}
      <Footer />
    </>
  );
}
