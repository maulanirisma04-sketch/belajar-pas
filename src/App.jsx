import React, { useEffect } from 'react';
import { Route, Routes, useLocation, Link } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Landing from './pages/Landing.jsx';
import About from './pages/About.jsx';
import Identity from './pages/Identity.jsx';
import Quiz from './pages/Quiz.jsx';
import Result from './pages/Result.jsx';
import History from './pages/History.jsx';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

function NotFound() {
  return (
    <main className="container-x grid min-h-[60vh] place-items-center py-20 text-center">
      <div>
        <h1 className="text-5xl font-extrabold">Halaman tidak ditemukan</h1>
        <p className="mt-3 text-charcoal/70">Sepertinya kamu tersesat. Yuk, kembali ke beranda.</p>
        <Link to="/" className="btn-primary mt-6">Ke Beranda</Link>
      </div>
    </main>
  );
}

export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop />
      <Navbar />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/tentang" element={<About />} />
          <Route path="/identitas" element={<Identity />} />
          <Route path="/tes" element={<Quiz />} />
          <Route path="/hasil" element={<Result />} />
          <Route path="/hasil/:id" element={<Result />} />
          <Route path="/riwayat" element={<History />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}
