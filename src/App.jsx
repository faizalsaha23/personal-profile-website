import { useEffect, useRef, useContext, Suspense, lazy } from 'react';
import { Routes, Route, NavLink, useLocation } from 'react-router-dom';
import { Profile, Gallery, Professional, Hobbies, Garage } from './pages/pages.jsx';
import Credits from './pages/Credits.jsx';
import { TintContext, TINTS } from './context/TintContext.jsx';
const Guestbook = lazy(() => import('./pages/Guestbook.jsx'));

const GLOWS = [[12.7, 52.4, 10], [17, 53, 8], [41.8, 52, 8], [47.9, 50.8, 11], [35.5, 65.6, 5]];

function Rain() {
  const ref = useRef();
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const c = ref.current, x = c.getContext('2d'); let W, H, raf;
    const D = Array.from({ length: 110 }, () => ({ x: Math.random() * 2000, y: Math.random() * 1200, l: 10 + Math.random() * 18, s: 9 + Math.random() * 9 }));
    const rs = () => { W = c.width = innerWidth; H = c.height = innerHeight; }; rs(); addEventListener('resize', rs);
    const f = () => { x.clearRect(0, 0, W, H); x.strokeStyle = 'rgba(170,190,255,.26)'; x.beginPath();
      D.forEach(d => { d.y += d.s; d.x -= d.s * .25; if (d.y > H) { d.y = -20; d.x = Math.random() * (W + 200); } x.moveTo(d.x, d.y); x.lineTo(d.x + d.l * .25, d.y - d.l); });
      x.stroke(); raf = requestAnimationFrame(f); }; f();
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', rs); };
  }, []);
  return <canvas ref={ref} className="rain" aria-hidden="true" />;
}

function Scene({ tint }) {
  const st = useRef();
  useEffect(() => {
    let tx = 0, ty = 0, cx = 0, cy = 0, raf;
    const mv = e => { tx = (e.clientX / innerWidth - .5) * -26; ty = (e.clientY / innerHeight - .5) * -16; };
    addEventListener('pointermove', mv);
    const f = () => { cx += (tx - cx) * .06; cy += (ty - cy) * .06; st.current.style.transform = `translate(calc(-50% + ${cx}px),calc(-50% + ${cy}px))`; raf = requestAnimationFrame(f); }; f();
    return () => { removeEventListener('pointermove', mv); cancelAnimationFrame(raf); };
  }, []);
  return (
    <div className="stage" ref={st} aria-hidden="true"><div className="zoom">
      <div className="photo" style={{ filter: `hue-rotate(${tint[1]}deg) saturate(1.1)` }} />
      <div className="under" />
      {GLOWS.map(([l, t, w], i) => <div key={i} className="glow" style={{ left: l + '%', top: t + '%', width: w + '%', animationDelay: i * .3 + 's' }} />)}
      <div className="streak" style={{ top: '19%', animationDuration: '6s' }} /><div className="streak" style={{ top: '27%', animationDuration: '4s', animationDelay: '2s' }} />
    </div></div>
  );
}

export default function App() {
  const { ti, dispatch } = useContext(TintContext);
  const tint = TINTS[ti], { pathname } = useLocation();
  useEffect(() => { const r = document.documentElement.style; r.setProperty('--a', tint[2]); r.setProperty('--b', tint[3]); localStorage.setItem('tint', ti); }, [ti]);
  useEffect(() => { scrollTo(0, 0); }, [pathname]);
  const links = [['/', 'Profile'], ['/gallery', 'Gallery'], ['/professional', 'Professional'], ['/hobbies', 'Hobbies'], ['/garage', 'Garage'], ['/guestbook', 'Guestbook'], ['/credits', 'Credits']];
  return (
    <div className={pathname === '/' ? 'app' : 'app dim'}>
      <Scene tint={tint} /><Rain />
      <div className="shade" /><div className="grain" />
      <nav><b>faizal.saha<i>_</i></b><ul>{links.map(([to, t]) => <li key={to}><NavLink to={to} end={to === '/'}>{t}</NavLink></li>)}</ul></nav>
      <main className="page">
        <Routes>
          <Route path="/" element={<Profile />} /><Route path="/profile" element={<Profile />} />
          <Route path="/gallery" element={<Gallery />} /><Route path="/professional" element={<Professional />} />
          <Route path="/hobbies" element={<Hobbies />} /><Route path="/garage" element={<Garage />} /><Route path="/guestbook" element={<Suspense fallback={<p>Loading...</p>}><Guestbook /></Suspense>} /><Route path="/credits" element={<Credits />} />
          <Route path="*" element={<Profile />} />
        </Routes>
      </main>
      <div className="pick" role="group" aria-label="Choose a tint">{TINTS.map((t, i) => <button key={t[0]} className={i === ti ? 'on' : ''} onClick={() => dispatch({ type: 'SET', value: i })}>{t[0]}</button>)}</div>
    </div>
  );
}
