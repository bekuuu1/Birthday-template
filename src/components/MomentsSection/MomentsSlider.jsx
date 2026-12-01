import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import birthdayData from '../../data/birthdayData';

export default function MomentsSlider({ nextStep }) {
  const [index, setIndex] = useState(0);
  const [failedPhoto, setFailedPhoto] = useState(null);
  const moments = birthdayData.moments;
  const moment = moments[index];
  const last = index === moments.length - 1;
  function move(delta) {
    setIndex(current => Math.max(0, Math.min(moments.length - 1, current + delta)));
  }
  if (!moment) return <section className="memory-screen"><h1>More memories to come</h1><button className="journey-button" onClick={nextStep}>Continue →</button></section>;
  return (
    <section className="memory-screen">
      <p className="keepsake-label">THE LITTLE THINGS I KEEP</p>
      <h1>Good days, better company.</h1>
      <AnimatePresence mode="wait">
        <motion.article key={index} className="memory-card"
          initial={{ opacity: 0, y: 12, rotate: -2 }} animate={{ opacity: 1, y: 0, rotate: 0 }} exit={{ opacity: 0, x: -30 }}
          transition={{ duration: 0.25 }} drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={0.15}
          onDragEnd={(_, info) => { if (Math.abs(info.offset.x) > 60) move(info.offset.x < 0 ? 1 : -1); }}>
          {moment.photo && failedPhoto !== moment.photo ? (
            <img className="memory-photo" src={moment.photo.startsWith("/") ? `${import.meta.env.BASE_URL}${moment.photo.slice(1)}` : moment.photo} alt={moment.title} draggable={false} onError={() => setFailedPhoto(moment.photo)} />
          ) : (
            <div className={`memory-photo memory-placeholder memory-color-${index % 3}`}>
              <span aria-hidden="true">{moment.icon}</span><p>little moments,<br />lovely memories</p>
            </div>
          )}
          <h2>{moment.title}</h2>
          <p>{moment.message}</p>
        </motion.article>
      </AnimatePresence>
      <nav className="memory-navigation" aria-label="Memory cards">
        <button onClick={() => move(-1)} disabled={index === 0} aria-label="Previous memory">←</button>
        <span aria-live="polite">{index + 1} / {moments.length}</span>
        <button onClick={() => move(1)} disabled={last} aria-label="Next memory">→</button>
      </nav>
      {last && <button className="journey-button" onClick={nextStep}>A little note for you →</button>}
    </section>
  );
}
