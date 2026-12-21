import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useNavigate, Link } from 'react-router-dom';
import { signInWithEmailAndPassword, signInWithPopup, signOut } from 'firebase/auth';
import { collection, addDoc, getDocs, updateDoc, doc } from 'firebase/firestore';
import { auth, db, googleProvider } from './firebase';

const Hero = () => (
  <section className="py-12 bg-cover bg-center" style={{ backgroundImage: 'url(/hero.jpg)' }}>
    <div className="container mx-auto text-center text-white">
      <h1 className="text-4xl font-bold mb-4">Welcome to IronFit Gym</h1>
      <p className="text-lg mb-8">Join our community and transform your life!</p>
      <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-full">Get Started</button>
    </div>
  </section>
);

const Plans = () => (
  <section className="py-12 bg-gray-100">
    <div className="container mx-auto text-center">
      <h2 className="text-3xl font-bold mb-8">Our Plans</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-white p-8 rounded-lg shadow-md">
          <h3 className="text-xl font-bold mb-4">Basic Plan</h3>
          <p className="mb-4">Access to basic facilities and training sessions.</p>
          <p className="text-2xl font-bold">$20/mo</p>
        </div>
        <div className="bg-white p-8 rounded-lg shadow-md">
          <h3 className="text-xl font-bold mb-4">Standard Plan</h3>
          <p className="mb-4">Everything in Basic Plan plus personal trainer.</p>
          <p className="text-2xl font-bold">$40/mo</p>
        </div>
        <div className="bg-white p-8 rounded-lg shadow-md">
          <h3 className="text-xl font-bold mb-4">Premium Plan</h3>
          <p className="mb-4">Everything in Standard Plan plus exclusive classes.</p>
          <p className="text-2xl font-bold">$60/mo</p>
        </div>
      </div>
    </div>
  </section>
);

const Trainers = () => (
  <section className="py-12">
    <div className="container mx-auto text-center">
      <h2 className="text-3xl font-bold mb-8">Meet Our Trainers</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-white p-8 rounded-lg shadow-md">
          <img src="/trainer1.jpg" alt="Trainer 1" className="w-full h-48 object-cover rounded-t-lg" />
          <h3 className="text-xl font-bold mt-4">John Doe</h3>
          <p className="text-gray-600">Certified Personal Trainer</p>
        </div>
        <div className="bg-white p-8 rounded-lg shadow-md">
          <img src="/trainer2.jpg" alt="Trainer 2" className="w-full h-48 object-cover rounded-t-lg" />
          <h3 className="text-xl font-bold mt-4">Jane Smith</h3>
          <p className="text-gray-600">Certified Personal Trainer</p>
        </div>
        <div className="bg-white p-8 rounded-lg shadow-md">
          <img src="/trainer3.jpg" alt="Trainer 3" className="w-full h-48 object-cover rounded-t-lg" />
          <h3 className="text-xl font-bold mt-4">Alex Johnson</h3>
          <p className="text-gray-600">Certified Personal Trainer</p>
        </div>
      </div>
    </div>
  </section>
);

const Gallery = () => (
  <section className="py-12 bg-gray-100">
    <div className="container mx-auto text-center">
      <h2 className="text-3xl font-bold mb-8">Gallery</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <img src="/gallery1.jpg" alt="Gallery 1" className="w-full h-48 object-cover rounded-lg" />
        <img src="/gallery2.jpg" alt="Gallery 2" className="w-full h-48 object-cover rounded-lg" />
        <img src="/gallery3.jpg" alt="Gallery 3" className="w-full h-48 object-cover rounded-lg" />
      </div>
    </div>
  </section>
);

const Contact = () => (
  <section className="py-12">
    <div className="container mx-auto text-center">
      <h2 className="text-3xl font-bold mb-8">Contact Us</h2>
      <form className="max-w-md mx-auto">
        <input type="text" placeholder="Name" className="w-full p-3 mb-4 border rounded-lg" />
        <input type="email" placeholder="Email" className="w-full p-3 mb-4 border rounded-lg" />
        <textarea placeholder="Message" className="w-full p-3 mb-4 border rounded-lg" rows="4"></textarea>
        <button type="submit" className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-full">Send Message</button>
      </form>
    </div>
  </section>
);

const EnquiryForm = ({ db }) => {
  const [formData, setFormData] = useState({ fullName: '', phone: '', email: '', fitnessGoal: '', preferredTime: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (db) {
      try {
        await addDoc(collection(db, 'enquiries'), { ...formData, status: 'Pending', createdAt: new Date() });
        alert('Enquiry submitted successfully!');
        setFormData({ fullName: '', phone: '', email: '', fitnessGoal: '', preferredTime: '' });
      } catch (error) {
        console.error('Error adding document: ', error);
      }
    } else {
      localStorage.setItem('enquiry', JSON.stringify(formData));
      alert('Enquiry saved locally. Please configure Firebase for cloud storage.');
    }
  };

  return (
    <section className="py-12 bg-gray-100">
      <div className="container mx-auto text-center">
        <h2 className="text-3xl font-bold mb-8">Enquire Now</h2>
        <form onSubmit={handleSubmit} className="max-w-md mx-auto">
          <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} placeholder="Full Name" className="w-full p-3 mb-4 border rounded-lg" required />
          <input type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="Phone Number" className="w-full p-3 mb-4 border rounded-lg" required />
          <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Email" className="w-full p-3 mb-4 border rounded-lg" required />
          <select name="fitnessGoal" value={formData.fitnessGoal} onChange={handleChange} className="w-full p-3 mb-4 border rounded-lg" required>
            <option value="">Select Fitness Goal</option>
            <option value="Weight Loss">Weight Loss</option>
            <option value="Muscle Gain">Muscle Gain</option>
            <option value="General Fitness">General Fitness</option>
          </select>
          <select name="preferredTime" value={formData.preferredTime} onChange={handleChange} className="w-full p-3 mb-4 border rounded-lg" required>
            <option value="">Preferred Time</option>
            <option value="Morning">Morning</option>
            <option value="Evening">Evening</option>
          </select>
          <button type="submit" className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-full">Submit</button>
        </form>
      </div>
    </section>
  );
};

const AdminLogin = ({ auth, googleProvider, navigate }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleEmailLogin = async (e) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate('/admin/dashboard');
    } catch (error) {
      alert('Login failed: ' + error.message);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
      navigate('/admin/dashboard');
    } catch (error) {
      alert('Login failed: ' + error.message);
    }
  };

  return (
    <section className="py-12 bg-gray-100">
      <div className="container mx-auto text-center">
        <h2 className="text-3xl font-bold mb-8">Admin Login</h2>
        <form onSubmit={handleEmailLogin} className="max-w-md mx-auto">
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className="w-full p-3 mb-4 border rounded-lg" required />
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" className="w-full p-3 mb-4 border rounded-lg" required />
          <button type="submit" className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-full mb-4">Login with Email</button>
        </form>
        <button onClick={handleGoogleLogin} className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-full">Login with Google</button>
      </div>
    </section>
  );
};

const AdminDashboard = ({ auth, db, navigate }) => {
  const [enquiries, setEnquiries] = useState([]);

  useEffect(() => {
    const fetchEnquiries = async () => {
      if (db) {
        const querySnapshot = await getDocs(collection(db, 'enquiries'));
        setEnquiries(querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      }
    };
    fetchEnquiries();
  }, [db]);

  const handleSignOut = async () => {
    await signOut(auth);
    navigate('/');
  };

  const updateStatus = async (id, newStatus) => {
    if (db) {
      await updateDoc(doc(db, 'enquiries', id), { status: newStatus });
      setEnquiries(enquiries.map(enquiry => (enquiry.id === id ? { ...enquiry, status: newStatus } : enquiry)));
    }
  };

  return (
    <section className="py-12 bg-gray-100">
      <div className="container mx-auto text-center">
        <h2 className="text-3xl font-bold mb-8">Admin Dashboard</h2>
        <button onClick={handleSignOut} className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-full mb-8">Sign Out</button>
        <table className="w-full table-auto">
          <thead>
            <tr>
              <th className="px-4 py-2">Name</th>
              <th className="px-4 py-2">Email</th>
              <th className="px-4 py-2">Goal</th>
              <th className="px-4 py-2">Time</th>
              <th className="px-4 py-2">Status</th>
              <th className="px-4 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {enquiries.map(enquiry => (
              <tr key={enquiry.id}>
                <td className="border px-4 py-2">{enquiry.fullName}</td>
                <td className="border px-4 py-2">{enquiry.email}</td>
                <td className="border px-4 py-2">{enquiry.fitnessGoal}</td>
                <td className="border px-4 py-2">{enquiry.preferredTime}</td>
                <td className="border px-4 py-2">{enquiry.status}</td>
                <td className="border px-4 py-2">
                  <button onClick={() => updateStatus(enquiry.id, 'Contacted')} className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded mr-2">Contacted</button>
                  <button onClick={() => updateStatus(enquiry.id, 'Joined')} className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded mr-2">Joined</button>
                  <button onClick={() => updateStatus(enquiry.id, 'Rejected')} className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded">Rejected</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

const App = () => {
  const navigate = useNavigate();
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-white dark:bg-slate-950 py-4">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center">
            <img src="/logo.png" alt="Logo" className="w-10 h-10 mr-4" />
            <h1 className="text-xl font-bold">IronFit Gym</h1>
          </div>
          <button onClick={() => setDarkMode(!darkMode)} className="bg-gray-200 dark:bg-gray-700 p-2 rounded-full">
            {darkMode ? '☀️' : '🌙'}
          </button>
        </div>
      </header>
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<><Hero /><Plans /><Trainers /><Gallery /><EnquiryForm db={db} /><Contact /></>} />
          <Route path="/admin/login" element={<AdminLogin auth={auth} googleProvider={googleProvider} navigate={navigate} />} />
          <Route path="/admin/dashboard" element={auth.currentUser ? <AdminDashboard auth={auth} db={db} navigate={navigate} /> : <Navigate to="/admin/login" />} />
        </Routes>
      </main>
      <footer className="bg-gray-100 dark:bg-slate-900 py-4 text-center">
        <p className="text-gray-600 dark:text-gray-400">© 2023 IronFit Gym. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default App;
