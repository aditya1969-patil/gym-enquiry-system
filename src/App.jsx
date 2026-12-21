import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate, Link, useNavigate } from 'react-router-dom';
import { signInWithEmailAndPassword, signInWithPopup, signOut, onAuthStateChanged } from 'firebase/auth';
import { collection, addDoc, getDocs, updateDoc, doc } from 'firebase/firestore';
import { auth, db, googleProvider } from './firebase';

const PLANS = [
  { name: 'Basic', price: '₹999/mo', features: ['Gym floor access', 'Locker', '1 group class/week'] },
  { name: 'Pro', price: '₹1,499/mo', features: ['All Basic features', 'Unlimited group classes', 'Diet plan'] },
  { name: 'Elite', price: '₹2,499/mo', features: ['All Pro features', 'Personal trainer', 'Recovery zone'] },
];
const TRAINERS = [
  { name: 'Arjun Mehta', role: 'Strength Coach', exp: '8 years' },
  { name: 'Priya Sharma', role: 'Yoga & Mobility', exp: '6 years' },
  { name: 'Rohan Patil', role: 'CrossFit Coach', exp: '5 years' },
];
const GALLERY = ['Weights Zone', 'Cardio Deck', 'Yoga Studio', 'CrossFit Arena', 'Spin Room', 'Recovery Zone'];
const STATUSES = ['Pending', 'Contacted', 'Joined', 'Rejected'];
const inputCls = 'w-full p-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900';
const btnCls = 'bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 w-full font-semibold';

function useDarkMode() {
  const [dark, setDark] = useState(() => localStorage.getItem('theme') === 'dark');
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  }, [dark]);
  return [dark, setDark];
}

function Navbar({ dark, setDark, user }) {
  return (
    <header className="sticky top-0 z-10 bg-white dark:bg-slate-900 shadow">
      <nav className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center gap-4">
        <Link to="/" className="text-xl font-extrabold">IRON<span className="text-orange-500">FIT</span></Link>
        <a href="/#plans" className="hover:text-orange-500">Plans</a>
        <a href="/#trainers" className="hover:text-orange-500">Trainers</a>
        <a href="/#gallery" className="hover:text-orange-500">Gallery</a>
        <a href="/#enquiry" className="hover:text-orange-500">Enquiry</a>
        <a href="/#contact" className="hover:text-orange-500">Contact</a>
        <span className="flex-1" />
        <button onClick={() => setDark(!dark)} className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700">
          {dark ? '☀ Light' : '🌙 Dark'}
        </button>
        <Link to={user ? '/admin' : '/admin/login'} className="px-4 py-2 rounded-lg bg-orange-500 text-white font-semibold">
          {user ? 'Admin Dashboard' : 'Admin Login'}
        </Link>
      </nav>
    </header>
  );
}

function Home() {
  const [form, setForm] = useState({ fullName: '', phone: '', email: '', fitnessGoal: '', preferredTime: '' });
  const [msg, setMsg] = useState('');
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  async function submit(e) {
    e.preventDefault();
    const enquiry = { ...form, status: 'Pending', notes: '', createdAt: new Date().toISOString() };
    try {
      if (db) await addDoc(collection(db, 'enquiries'), enquiry);
      else {
        const list = JSON.parse(localStorage.getItem('enquiries') || '[]');
        list.push({ id: String(Date.now()), ...enquiry });
        localStorage.setItem('enquiries', JSON.stringify(list));
      }
      setMsg('Enquiry submitted! We will contact you soon.');
      setForm({ fullName: '', phone: '', email: '', fitnessGoal: '', preferredTime: '' });
    } catch (err) { setMsg('Could not submit: ' + err.message); }
  }
  return (
    <main>
      <section className="py-24 text-center bg-gradient-to-br from-slate-900 to-orange-700 text-white px-4">
        <h1 className="text-5xl font-extrabold mb-4">Welcome to IronFit Gym</h1>
        <p className="text-lg mb-8">Join our elite training program today!</p>
        <a href="#enquiry" className="bg-orange-500 px-8 py-3 rounded-lg font-bold hover:bg-orange-600">Start Free Trial</a>
      </section>
      <section id="plans" className="py-16 max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-10">Membership Plans</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {PLANS.map((p) => (
            <div key={p.name} className="p-6 rounded-2xl shadow bg-white dark:bg-slate-800 text-center">
              <h3 className="text-xl font-bold">{p.name}</h3>
              <p className="text-3xl font-extrabold text-orange-500 my-4">{p.price}</p>
              <ul className="space-y-2 mb-6">{p.features.map((f) => <li key={f}>✓ {f}</li>)}</ul>
              <a href="#enquiry" className="inline-block bg-orange-500 text-white px-6 py-2 rounded-lg">Enquire</a>
            </div>
          ))}
        </div>
      </section>
      <section id="trainers" className="py-16 bg-slate-100 dark:bg-slate-800">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-10">Our Trainers</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {TRAINERS.map((t) => (
              <div key={t.name} className="p-6 rounded-2xl bg-white dark:bg-slate-900 text-center shadow">
                <div className="w-20 h-20 mx-auto rounded-full bg-orange-500 text-white text-3xl font-bold flex items-center justify-center">{t.name[0]}</div>
                <h3 className="text-xl font-bold mt-4">{t.name}</h3>
                <p>{t.role}</p><p className="text-sm opacity-70">{t.exp} experience</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section id="gallery" className="py-16 max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-10">Gallery</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {GALLERY.map((g, i) => (
            <div key={g} className={`h-40 rounded-2xl flex items-end p-4 text-white font-bold bg-gradient-to-br ${i % 2 ? 'from-orange-600 to-red-700' : 'from-slate-700 to-slate-900'}`}>{g}</div>
          ))}
        </div>
      </section>
      <section id="enquiry" className="py-16 bg-slate-100 dark:bg-slate-800">
        <h2 className="text-3xl font-bold text-center mb-8">Enquire Now</h2>
        <form onSubmit={submit} className="max-w-md mx-auto space-y-4 px-4">
          <input name="fullName" value={form.fullName} onChange={change} placeholder="Full Name" className={inputCls} required />
          <input name="phone" type="tel" value={form.phone} onChange={change} placeholder="Phone Number" className={inputCls} required />
          <input name="email" type="email" value={form.email} onChange={change} placeholder="Email Address" className={inputCls} required />
          <select name="fitnessGoal" value={form.fitnessGoal} onChange={change} className={inputCls} required>
            <option value="">Select Fitness Goal</option><option>Weight Loss</option><option>Muscle Gain</option><option>General Fitness</option>
          </select>
          <select name="preferredTime" value={form.preferredTime} onChange={change} className={inputCls} required>
            <option value="">Preferred Time</option><option>Morning</option><option>Evening</option>
          </select>
          <button className={btnCls}>Submit Enquiry</button>
          {msg && <p className="text-center font-semibold">{msg}</p>}
        </form>
      </section>
      <section id="contact" className="py-16 text-center px-4">
        <h2 className="text-3xl font-bold mb-6">Contact Us</h2>
        <p>Email: contact@ironfitgym.com</p>
        <p>Phone: +91 98765 43210</p>
        <p>Open Mon–Sat, 5 AM – 10 PM</p>
      </section>
    </main>
  );
}

function AdminLogin({ setUser }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');
  const navigate = useNavigate();
  async function login(e) {
    e.preventDefault();
    if (!auth) { setErr('Firebase is not configured yet. Add VITE_FIREBASE_* env vars.'); return; }
    try { const c = await signInWithEmailAndPassword(auth, email, password); setUser(c.user); navigate('/admin'); }
    catch (e2) { setErr(e2.message); }
  }
  async function google() {
    if (!auth) { setErr('Firebase is not configured yet. Add VITE_FIREBASE_* env vars.'); return; }
    try { const c = await signInWithPopup(auth, googleProvider); setUser(c.user); navigate('/admin'); }
    catch (e2) { setErr(e2.message); }
  }
  return (
    <main className="py-24 px-4">
      <h2 className="text-3xl font-bold text-center mb-8">Admin Login</h2>
      <form onSubmit={login} className="max-w-md mx-auto space-y-4">
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className={inputCls} required />
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" className={inputCls} required />
        <button className={btnCls}>Login</button>
        <button type="button" onClick={google} className="w-full px-6 py-3 rounded-lg border border-slate-300 dark:border-slate-700 font-semibold">Continue with Google</button>
        {err && <p className="text-red-500 text-center">{err}</p>}
      </form>
    </main>
  );
}

function AdminDashboard({ user, setUser }) {
  const [rows, setRows] = useState([]);
  const navigate = useNavigate();
  useEffect(() => {
    (async () => {
      if (db) {
        const snap = await getDocs(collection(db, 'enquiries'));
        setRows(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
      } else setRows(JSON.parse(localStorage.getItem('enquiries') || '[]'));
    })().catch(() => setRows(JSON.parse(localStorage.getItem('enquiries') || '[]')));
  }, []);
  async function setStatus(id, status) {
    if (db) await updateDoc(doc(db, 'enquiries', id), { status });
    const next = rows.map((r) => (r.id === id ? { ...r, status } : r));
    setRows(next);
    if (!db) localStorage.setItem('enquiries', JSON.stringify(next));
  }
  async function logout() {
    if (auth) await signOut(auth).catch(() => {});
    setUser(null); navigate('/');
  }
  if (!user && auth) return <Navigate to="/admin/login" replace />;
  return (
    <main className="py-12 max-w-6xl mx-auto px-4">
      <div className="flex items-center gap-4 mb-8">
        <h2 className="text-3xl font-bold flex-1">Enquiries</h2>
        <button onClick={logout} className="px-4 py-2 rounded-lg bg-slate-800 text-white dark:bg-slate-200 dark:text-slate-900">Logout</button>
      </div>
      {!auth && <p className="mb-4">Firebase not configured — showing enquiries saved in this browser.</p>}
      {rows.length === 0 ? <p>No enquiries yet.</p> : (
        <div className="overflow-x-auto"><table className="w-full text-left">
          <thead><tr className="border-b"><th className="p-2">Name</th><th className="p-2">Phone</th><th className="p-2">Goal</th><th className="p-2">Time</th><th className="p-2">Status</th></tr></thead>
          <tbody>{rows.map((r) => (
            <tr key={r.id} className="border-b border-slate-200 dark:border-slate-700">
              <td className="p-2">{r.fullName}</td><td className="p-2">{r.phone}</td>
              <td className="p-2">{r.fitnessGoal}</td><td className="p-2">{r.preferredTime}</td>
              <td className="p-2"><select value={r.status || 'Pending'} onChange={(e) => setStatus(r.id, e.target.value)} className="p-2 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900">
                {STATUSES.map((s) => <option key={s}>{s}</option>)}
              </select></td>
            </tr>))}
          </tbody></table></div>
      )}
    </main>
  );
}

export default function App() {
  const [dark, setDark] = useDarkMode();
  const [user, setUser] = useState(null);
  useEffect(() => {
    const unsub = auth && onAuthStateChanged(auth, (u) => setUser(u));
    return () => unsub?.();
  }, []);
  return (
    <div className="min-h-screen bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">
      <Navbar dark={dark} setDark={setDark} user={user} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/admin/login" element={<AdminLogin setUser={setUser} />} />
        <Route path="/admin" element={<AdminDashboard user={user} setUser={setUser} />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <footer className="py-8 text-center bg-slate-900 text-slate-200">© {new Date().getFullYear()} IronFit Gym</footer>
    </div>
  );
}
