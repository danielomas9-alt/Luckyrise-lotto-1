import React, {useEffect, useState} from 'react';

const API = import.meta.env.VITE_API_BASE || 'http://localhost:4000/api';

export default function App(){
  const [testimonials, setTestimonials] = useState([]);
  const [winners, setWinners] = useState([]);
  const [form, setForm] = useState({name:'',email:'',country:'Nigeria',phone:''});
  const [message, setMessage] = useState(null);

  useEffect(()=>{
    fetch(API + '/testimonials').then(r=>r.json()).then(setTestimonials).catch(()=>{});
    fetch(API + '/winners').then(r=>r.json()).then(setWinners).catch(()=>{});
  },[]);

  async function submit(e){
    e.preventDefault();
    setMessage('Submitting...');
    const res = await fetch(API + '/entries', {
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body: JSON.stringify(form)
    });
    const data = await res.json();
    if(res.ok) {
      setMessage('Entry received — ticket: ' + data.ticket);
      setForm({name:'',email:'',country:'Nigeria',phone:''});
    } else {
      setMessage('Error: ' + (data.error || 'unknown'));
    }
  }

  return (
    <div className="wrap">
      <header className="hero">
        <div>
          <h1>LuckyRise Sweepstakes</h1>
          <p className="lead">Enter to win weekly prizes. No purchase necessary.</p>
        </div>
        <div className="prize-card">
          <strong>Current prize: ₦500,000</strong>
          <div>Draw: Nov 15, 2025</div>
        </div>
      </header>

      <main className="container">
        <section className="left">
          <h2>How it works</h2>
          <ol>
            <li>Create a free account by entering your details.</li>
            <li>Confirm age and accept rules.</li>
            <li>Winners are announced publicly after each draw.</li>
          </ol>

          <h3>Testimonials</h3>
          <div className="testi-list">
            {testimonials.length ? testimonials.map(t=>(
              <blockquote key={t.id}><strong>{t.public_name}</strong> — <small>{t.location}</small><div>{t.text}</div></blockquote>
            )) : <div>No testimonials yet.</div>}
          </div>

          <h3>Past winners</h3>
          <ul className="winners">
            {winners.length ? winners.map(w=>(
              <li key={w.winner_id}><strong>{w.winner_name}</strong> — {w.prize} <span className="muted">({w.draw_date || '—'})</span></li>
            )) : <li>No winners yet.</li>}
          </ul>
        </section>

        <aside className="right card">
          <h3>Enter now</h3>
          <form onSubmit={submit}>
            <label>Full name<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} /></label>
            <label>Email<input type="email" required value={form.email} onChange={e=>setForm({...form,email:e.target.value})} /></label>
            <label>Country
              <select value={form.country} onChange={e=>setForm({...form,country:e.target.value})}>
                <option>Nigeria</option><option>Ghana</option><option>United Kingdom</option><option>United States</option>
              </select>
            </label>
            <label>Phone<input value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} /></label>
            <label className="small"><input type="checkbox" required /> I confirm I am 18+ and accept the rules</label>
            <button type="submit">Submit entry</button>
          </form>
          {message && <div className="message">{message}</div>}
        </aside>
      </main>

      <footer className="footer">
        © 2025 LuckyRise Sweepstakes — prototype. Do not use in production without legal review.
      </footer>
    </div>
  )
}
