import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/cormorant-garamond/400.css';
import '@fontsource/cormorant-garamond/400-italic.css';
import '@fontsource/cormorant-garamond/500.css';
import '@fontsource/dm-sans/400.css';
import './style.css';
import { content } from './content';
import { countdown } from './countdown';
import { Analytics } from '@vercel/analytics/react';

function Music() {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState(false);
  useEffect(() => {
    if (audio.current) audio.current.volume = content.audio.volume;
  }, []);
  async function toggle() {
    if (!audio.current) return;
    if (playing) audio.current.pause();
    else try { await audio.current.play(); setError(false); } catch { setError(true); }
  }
  return <div className="music"><button onClick={toggle} disabled={!content.audio.src} aria-pressed={playing} aria-label={playing ? 'Pause music' : 'Play music'}><span aria-hidden="true">{playing ? 'Ⅱ' : '♪'}</span><span>{!content.audio.src ? 'A song, someday' : playing ? 'Pause our song' : 'Play our song'}</span></button>{content.audio.src && <audio ref={audio} src={content.audio.src} preload="none" loop playsInline onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onError={() => { setError(true); setPlaying(false); }}/>}<span role="status">{error ? 'Our song is unavailable right now.' : ''}</span></div>;
}
function App() {
  const [time, setTime] = useState(() => countdown(content.target));
  const [first] = useState(() => { try { return !localStorage.getItem('olf-introduction-seen'); } catch { return true; } });
  useEffect(() => {
    try { localStorage.setItem('olf-introduction-seen', 'yes'); } catch { /* Browsing remains available without storage. */ }
    const tick = () => setTime(countdown(content.target));
    const timer = window.setInterval(tick, 1000);
    document.addEventListener('visibilitychange', tick);
    return () => { clearInterval(timer); document.removeEventListener('visibilitychange', tick); };
  }, []);
  useEffect(() => { if ('serviceWorker' in navigator && import.meta.env.PROD) navigator.serviceWorker.register('/sw.js').catch(() => {}); }, []);
  return <div className={first ? 'first-visit' : ''}>
    <a className="skip" href="#countdown">Go to our countdown</a>
    <header><a className="wordmark" href="#beginning">our little forever<span>EST. IN HOPE</span></a><a className="date-link" href="#countdown">03 / 02 / 2030 <span aria-hidden="true">↗</span></a></header>
    <main>
      <section id="beginning" className="opening"><div className="chapter-label"><span>01</span><i/> OUR LITTLE FOREVER</div><h1>Before there<br/>was <em>us.</em></h1><p className="opening-copy">{content.opening}</p><p className="photo-note">Two beginnings. One beautiful possibility.</p><a className="surprise-button" href="/portrait/index.html">
  I have a surprise for you <br />Click me<span aria-hidden="true">♡</span>
</a><a className="continue" href="#countdown">A LITTLE FURTHER, OUR LITTLE DREAM <span aria-hidden="true">↓</span></a></section>
      <section id="countdown" className="dream"><div className="chapter-label"><span>02</span><i/> A DATE WE'RE HOLDING CLOSE</div><p className="section-title">A day we dare to dream of</p><h2 className="date">03 <span>·</span> 02 <span>·</span> 2030</h2><div className="prose intro">{content.introduction.map(p => <p key={p}>{p}</p>)}</div>{time.arrived ? <div className="arrival"><h3>The day we dreamed of.</h3>{content.arrival.map(p => <p key={p}>{p}</p>)}</div> : <><div className="timer" role="timer" aria-label={`${time.values[0]} days, ${time.values[1]} hours, ${time.values[2]} minutes, ${time.values[3]} seconds until our chosen day`}>{time.values.map((value,index) => <div key={index}><span>{String(value).padStart(2,'0')}</span><small>{['DAYS','HOURS','MINUTES','SECONDS'][index]}</small></div>)}</div><p className="countdown-note">Not because we know what the future holds,<br/>but because we have something beautiful to pray for.</p></>}<span className="timezone">FEBRUARY 3, 2030 · MIDNIGHT IN INDIA</span></section>
      <section className="prayer"><div className="chapter-label"><span>03</span><i/> A LITTLE FAITH</div><p className="section-title">A prayer between us</p><blockquote>“But if we hope for what we do not yet have,<br className="desktop-break"/> we wait for it patiently.”</blockquote><cite>ROMANS 8:25 · NIV</cite><div className="divider"/><p className="reflection">{content.reflection}</p></section>
      <section className="closing"><div className="chapter-label"><span>04</span><i/> LOVE, HOPE & ALL THAT FOLLOWS</div><h2>Whatever<br/><em>tomorrow holds.</em></h2><div className="prose">{content.closing.map(p => <p key={p}>{p}</p>)}</div><p className="signature">Until then, one day at a time. ♡</p></section>
    </main><footer><a href="#beginning">our little forever</a><p>A little love. A little faith. A beautiful hope.</p></footer><Music/>
  </div>;
  createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
    <Analytics />
  </React.StrictMode>
);
}
createRoot(document.getElementById('root')!).render(<React.StrictMode><App/></React.StrictMode>);
