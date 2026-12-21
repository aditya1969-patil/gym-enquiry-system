import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useNavigate, Link } from 'react-router-dom';
import { signInWithEmailAndPassword, signInWithPopup, signOut, onAuthStateChanged } from 'firebase/auth';
import { collection, addDoc, getDocs, updateDoc, doc } from 'firebase/firestore';
import { auth, db, googleProvider } from './firebase';

const App = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [user, setUser] = useState(null);
  const [enquiries, setEnquiries] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const handleAuthChange = (user) => {
      setUser(user);
    };
    if (auth) {
      const unsub = auth.onAuthStateChanged(handleAuthChange);
      return () => unsub?.();
    }
  }, []);

  useEffect(() => {
    if (db) {
      const fetchEnquiries = async () => {
        const querySnapshot = await getDocs(collection(db, 'enquiries'));
        setEnquiries(querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      };
      fetchEnquiries();
    }
  }, [db]);

  const handleLogin = async (email, password) => {
    if (auth) {
      try {
        await signInWithEmailAndPassword(auth, email, password);
        navigate('/admin/dashboard');
      } catch (error) {
        alert(error.message);
      }
    }
  };

  const handleGoogleLogin = async () => {
    if (auth) {
      try {
        await signInWithPopup(auth, googleProvider);
        navigate('/admin/dashboard');
      } catch (error) {
        alert(error.message);
      }
    }
  };

  const handleLogout = async () => {
    if (auth) {
      await signOut(auth);
      navigate('/');
    }
  };

  const submitEnquiry = async (data) => {
    if (db) {
      try {
        await addDoc(collection(db, 'enquiries'), { ...data, status: 'Pending', createdAt: new Date() });
        alert('Enquiry submitted successfully!');
      } catch (error) {
        alert(error.message);
      }
    } else {
      localStorage.setItem('enquiry', JSON.stringify(data));
      alert('Enquiry saved locally. Please configure Firebase.');
    }
  };

  const updateEnquiryStatus = async (id, newStatus, notes) => {
    if (db) {
      try {
        await updateDoc(doc(db, 'enquiries', id), { status: newStatus, notes });
      } catch (error) {
        alert(error.message);
      }
    }
  };

  return (
    <div className={`${darkMode ? 'dark' : ''} min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300`}>
      <nav className="sticky top-0 z-50 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center shadow-lg shadow-orange-500/30 group-hover:scale-105 transition-transform">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
            </div>
            <div>
              <span className="text-xl font-extrabold tracking-tight block leading-none">IRON<span className="text-orange-500">FIT</span></span>
              <span className="text-[10px] mono text-slate-500 dark:text-slate-400 tracking-widest uppercase">Elite Fitness Club</span>
            </div>
          </a>
          <button onClick={() => setDarkMode(!darkMode)} className="text-slate-500 dark:text-slate-400 hover:text-orange-500">
            {darkMode ? '☀️' : '🌙'}
          </button>
        </div>
      </nav>
      <Routes>
        <Route path="/" element={<Home submitEnquiry={submitEnquiry} />} />
        <Route path="/admin/login" element={<AdminLogin handleLogin={handleLogin} handleGoogleLogin={handleGoogleLogin} />} />
        <Route path="/admin/dashboard" element={user ? <AdminDashboard enquiries={enquiries} updateEnquiryStatus={updateEnquiryStatus} /> : <Navigate to="/admin/login" />} />
      </Routes>
      <footer className="bg-slate-100 dark:bg-slate-800 py-6 text-center">
        <p className="text-slate-500 dark:text-slate-400">© 2023 IronFit Gym. All rights reserved.</p>
      </footer>
    </div>
  );
};

const Home = ({ submitEnquiry }) => (
  <div>
    <Hero />
    <Plans />
    <Trainers />
    <Gallery />
    <EnquiryForm submitEnquiry={submitEnquiry} />
    <Contact />
  </div>
);

const Hero = () => (
  <section className="py-24 bg-cover bg-center" style={{ backgroundImage: 'url(https://via.placeholder.com/1920x1080)' }}>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <h1 className="text-4xl font-bold mb-4">Welcome to IronFit Gym</h1>
      <p className="text-lg mb-8">Join our community and transform your life.</p>
      <button className="bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 transition-colors duration-300">Get Started</button>
    </div>
  </section>
);

const Plans = () => (
  <section className="py-12">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 className="text-3xl font-bold mb-8 text-center">Our Plans</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        <div className="bg-white dark:bg-slate-800 p-8 rounded-lg shadow-lg">
          <h3 className="text-xl font-bold mb-4">Basic Plan</h3>
          <p className="mb-4">Access to basic facilities and training sessions.</p>
          <p className="text-2xl font-bold">$29/mo</p>
        </div>
        <div className="bg-white dark:bg-slate-800 p-8 rounded-lg shadow-lg">
          <h3 className="text-xl font-bold mb-4">Standard Plan</h3>
          <p className="mb-4">Everything in Basic Plan plus personal training.</p>
          <p className="text-2xl font-bold">$49/mo</p>
        </div>
        <div className="bg-white dark:bg-slate-800 p-8 rounded-lg shadow-lg">
          <h3 className="text-xl font-bold mb-4">Premium Plan</h3>
          <p className="mb-4">Everything in Standard Plan plus exclusive classes.</p>
          <p className="text-2xl font-bold">$69/mo</p>
        </div>
      </div>
    </div>
  </section>
);

const Trainers = () => (
  <section className="py-12 bg-slate-100 dark:bg-slate-800">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 className="text-3xl font-bold mb-8 text-center">Meet Our Trainers</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        <div className="bg-white dark:bg-slate-700 p-8 rounded-lg shadow-lg">
          <img src="https://via.placeholder.com/150" alt="Trainer 1" className="rounded-full mb-4" />
          <h3 className="text-xl font-bold mb-2">John Doe</h3>
          <p className="text-slate-500 dark:text-slate-400">Certified Personal Trainer</p>
        </div>
        <div className="bg-white dark:bg-slate-700 p-8 rounded-lg shadow-lg">
          <img src="https://via.placeholder.com/150" alt="Trainer 2" className="rounded-full mb-4" />
          <h3 className="text-xl font-bold mb-2">Jane Smith</h3>
          <p className="text-slate-500 dark:text-slate-400">Certified Personal Trainer</p>
        </div>
        <div className="bg-white dark:bg-slate-700 p-8 rounded-lg shadow-lg">
          <img src="https://via.placeholder.com/150" alt="Trainer 3" className="rounded-full mb-4" />
          <h3 className="text-xl font-bold mb-2">Alex Johnson</h3>
          <p className="text-slate-500 dark:text-slate-400">Certified Personal Trainer</p>
        </div>
      </div>
    </div>
  </section>
);

const Gallery = () => (
  <section className="py-12">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 className="text-3xl font-bold mb-8 text-center">Gallery</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        <img src="https://via.placeholder.com/600" alt="Gallery 1" className="rounded-lg" />
        <img src="https://via.placeholder.com/600" alt="Gallery 2" className="rounded-lg" />
        <img src="https://via.placeholder.com/600" alt="Gallery 3" className="rounded-lg" />
      </div>
    </div>
  </section>
);

const EnquiryForm = ({ submitEnquiry }) => {
  const [formData, setFormData] = useState({ fullName: '', phone: '', email: '', fitnessGoal: '', preferredTime: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    submitEnquiry(formData);
  };

  return (
    <section className="py-12 bg-slate-100 dark:bg-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold mb-8 text-center">Enquire Now</h2>
        <form onSubmit={handleSubmit} className="max-w-md mx-auto space-y-4">
          <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} placeholder="Full Name" className="w-full p-3 rounded-lg border border-slate-300 dark:border-slate-700" required />
          <input type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="Phone Number" className="w-full p-3 rounded-lg border border-slate-300 dark:border-slate-700" required />
          <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Email Address" className="w-full p-3 rounded-lg border border-slate-300 dark:border-slate-700" required />
          <select name="fitnessGoal" value={formData.fitnessGoal} onChange={handleChange} className="w-full p-3 rounded-lg border border-slate-300 dark:border-slate-700" required>
            <option value="">Select Fitness Goal</option>
            <option value="Weight Loss">Weight Loss</option>
            <option value="Muscle Gain">Muscle Gain</option>
            <option value="General Fitness">General Fitness</option>
          </select>
          <select name="preferredTime" value={formData.preferredTime} onChange={handleChange} className="w-full p-3 rounded-lg border border-slate-300 dark:border-slate-700" required>
            <option value="">Preferred Time</option>
            <option value="Morning">Morning</option>
            <option value="Evening">Evening</option>
          </select>
          <button type="submit" className="bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 transition-colors duration-300 w-full">Submit Enquiry</button>
        </form>
      </div>
    </section>
  );
};

const Contact = () => (
  <section className="py-12">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 className="text-3xl font-bold mb-8 text-center">Contact Us</h2>
      <div className="text-center">
        <p className="mb-4">Have any questions? Feel free to reach out to us.</p>
        <p className="text-lg font-bold">Email: contact@ironfitgym.com</p>
        <p className="text-lg font-bold">Phone: (123) 456-7890</p>
      </div>
    </div>
  </section>
);

const AdminLogin = ({ handleLogin, handleGoogleLogin }) => (
  <section className="py-24 bg-cover bg-center" style={{ backgroundImage: 'url(https://via.placeholder.com/1920x1080)' }}>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <h2 className="text-3xl font-bold mb-8">Admin Login</h2>
      <form onSubmit={(e) => e.preventDefault()} className="max-w-md mx-auto space-y-4">
        <input type="email" placeholder="Email" className="w-full p-3 rounded-lg border border-slate-300 dark:border-slate-700" required />
        <input type="password" placeholder="Password" className="w-full p-3 rounded-lg border border-slate-300 dark:border-slate-700" required />
        <button type="submit" onClick={() => handleLogin('admin@example.com', 'password')} className="bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 transition-colors duration-300 w-full">Login</button>
        <button onClick={handleGoogleLogin} className="bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 px-6 py-3 rounded-lg hover:bg-orange-500 hover:text-white transition-colors duration-300 w-full flex items-center justify-center gap-2">
          <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.719c-0.999,5.373-3.448,9.865-7.135,12.332c-0.703,0.781-1.583,1.125-2.514,1.125c-1.93,0-3.504-0.67-4.868-1.887l-2.493,0.982c2.392,1.427,5.256,2.226,8.38,2.226c5.54,0,10.04-4.501,10.04-10.04H6.461V20h37.15z"/><path fill="#FF3D00" d="M6.461,40H24v-8.414H6.461V40z"/><path fill="#4CAF50" d="M6.461,31.586H24v-8.414H6.461V31.586z"/><path fill="#1976D2" d="M24,12.414V20h8.438l-6.579,4.086c0.999,2.966,2.234,5.414,3.969,7.448l-2.493,0.982c-1.472-2.16-3.504-3.714-6.005-4.783L24,20v8.414h8.438c-0.686,3.18-1.93,6.13-3.955,8.542l2.493,0.982C36.855,25.123,40,21.164,40,16c0-4.437-3

export default App;
