import { useEffect, useState, useMemo, useCallback, useTransition } from 'react';
import LegacyBadge from '../components/LegacyBadge.jsx';
import ProjectCard from '../components/ProjectCard.jsx';
import Modal from '../components/Modal.jsx';
import { Link } from 'react-router-dom';
import { me, facts, skills, projects, cars, photos, selfies, hobbies } from '../data.js';

export function Profile() {
  const [i, setI] = useState(0), [show, setShow] = useState(true);
  useEffect(() => {
    const id = setInterval(() => { setShow(false); setTimeout(() => { setI(x => (x + 1) % me.roles.length); setShow(true); }, 350); }, 2600);
    return () => clearInterval(id);
  }, []);
  return (
    <>
      <section className="hero">
        <small className="on">Online now · APC · {me.section}</small>
        <h1>Faizal<br /><span>Saha</span></h1>
        <p className="role" style={{ opacity: show ? 1 : 0 }}>{me.roles[i]}</p>
        <div className="btns"><Link className="btn" to="/garage">See my garage</Link><Link className="btn o" to="/gallery">Gallery</Link><button className="btn o" onPointerDown={() => document.body.classList.add('rev')} onPointerUp={() => document.body.classList.remove('rev')} onPointerLeave={() => document.body.classList.remove('rev')} onPointerCancel={() => document.body.classList.remove('rev')}>Hold to rev</button></div>
      </section>
      <section className="about">
        <LegacyBadge />
        <h2>About me</h2>
        <div className="aboutrow"><img className="me" src="/images/me-4.jpg" alt="Faizal Saha" /><p className="lead">{me.bio}</p></div>
        <div className="grid">{facts.map(([k, v]) => <div className="panel" key={k}><small>{k}</small><b>{v}</b></div>)}</div>
      </section>
    </>
  );
}

export function Gallery() {
  const [filter, setFilter] = useState('all');
  const [open, setOpen] = useState(null);
  const [isPending, startTransition] = useTransition();
  const items = useMemo(() => [...photos.map(p => ({ ...p, kind: 'car' })), ...selfies.map(p => ({ ...p, kind: 'me' }))].filter(p => filter === 'all' || p.kind === filter), [filter]);
  const pick = useCallback(p => setOpen(p), []);
  const change = f => startTransition(() => setFilter(f));
  return (
    <section><h2>Gallery</h2>
      <div className="btns">{[['all', 'All'], ['car', 'Car meets'], ['me', 'Me']].map(([k, t]) => <button key={k} className={filter === k ? 'btn' : 'btn o'} onClick={() => change(k)}>{t}</button>)}</div>
      {isPending && <p className="hint">Filtering...</p>}
      <div className="grid g4 sp">{items.map(p => (
        <figure className={p.kind === 'me' ? 'ph tall' : 'ph'} key={p.src + p.t} tabIndex={0} onClick={() => pick(p)} onKeyDown={e => e.key === 'Enter' && pick(p)} style={{ cursor: 'pointer' }}>
          <img src={p.src} alt={p.t} style={p.kind === 'me' ? { objectPosition: p.o } : { transform: `scale(${p.z})`, transformOrigin: p.o }} /><figcaption>{p.t}</figcaption>
        </figure>))}</div>
      <p className="hint">Click a picture to enlarge it. Add more in <code>public/images</code> and <code>src/data.js</code>.</p>
      <Modal isOpen={!!open} onClose={() => setOpen(null)} title={open?.t}>{open && <img src={open.src} alt={open.t} style={{ width: '100%', borderRadius: 12 }} />}</Modal>
    </section>
  );
}

export function Hobbies() {
  return (
    <section><h2>Hobbies &amp; Interests</h2>
      <p className="lead">{hobbies.intro}</p>
      <ul className="hob">{hobbies.list.map(h => <li className="panel" key={h}>{h}</li>)}</ul>
      <p className="lead sp">{hobbies.outro}</p>
    </section>
  );
}

export function Professional() {
  return (
    <section><h2>Professional</h2>
      <div className="grid g2">
        <div className="panel"><h3>Skills</h3>{skills.map(([k, v]) => <div className="sk" key={k}><span>{k}</span><div className="bar"><i style={{ width: v + '%' }} /></div></div>)}</div>
        <div className="panel"><h3>Education</h3><p className="big">BS Information Technology</p><p>{me.school} · {me.section}</p><p className="muted">{me.city}</p></div>
      </div>
      <h3 className="sp">Projects</h3>
      <div className="grid">{projects.map((p, i) => <ProjectCard key={p.t} {...p} done={i !== 0} />)}</div>
    </section>
  );
}

export function Garage() {
  return (
    <section><h2>Garage</h2>
      <p className="lead">My favorite JDM legends. Power is the factory figure in PS, and it’s approximate.</p>
      <div className="grid">{cars.map(c => (
        <article className="panel car" key={c.code}>
          <span className="code">{c.code}</span>
          <h3>{c.name}</h3><small>{c.years}</small>
          <p className="eng">{c.engine}</p>
          <div className="bar"><i style={{ width: c.ps / 3 + '%' }} /></div><small>≈{c.ps} PS</small>
          <p>{c.note}</p>
        </article>
      ))}</div>
    </section>
  );
}

