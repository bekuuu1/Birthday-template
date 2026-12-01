import { useState } from 'react';
import Keypad from './Keypad';
import birthdayData from '../data/birthdayData';
import amazed from '../assets/amazed-sparkle.gif';
import thinking from '../assets/thinking.gif';

export default function Login({ onUnlock }) {
  const [attempt, setAttempt] = useState(0);
  const [error, setError] = useState(false);
  function submit(code) {
    if (code === birthdayData.code) return onUnlock();
    setError(true);
    setAttempt(value => value + 1);
  }
  return (
    <main className="login-screen">
      <section className="login-note">
        <span className="login-eyebrow">A LITTLE SURPRISE, JUST FOR YOU</span>
        <img src={error ? thinking : amazed} alt="A little cat waiting with your surprise" />
        <h1>Some people make<br />ordinary days special.</h1>
        <p>You're one of them.<br />This little corner of the world is yours today.</p>
        <span className="login-signature">a birthday worth celebrating</span>
      </section>
      <section className="login-keypad" aria-label="Unlock your birthday surprise">
        <Keypad key={attempt} onSubmit={submit} />
        <p className="login-feedback" role="status">{error ? 'Not quite! Try those four special numbers again.' : 'Four little numbers. A whole lot of good wishes.'}</p>
      </section>
    </main>
  );
}
