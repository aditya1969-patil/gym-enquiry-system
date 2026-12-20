import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useNavigate, Link } from 'react-router-dom';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { collection, addDoc, updateDoc, doc } from 'firebase/firestore';
import { auth, db } from './firebase';

const Hero = () => (
  <section className="py-24">
    <div className="container mx-auto text-center">
      <h1 className="text-4xl font-bold mb-4">Welcome to IronFit Gym</h1>
      <p className="text-xl mb-8">! Join our! elite training program today!</p>
      <button className="bg-orange-500 text-white px-6 py-3 rounded hover:bg-orange-600">Get Started</button>
    </div>
  </section>
);

const Plans = () => (
  <section className="py-24">
    <div className="container mx-auto">
      <h2 className="text-3xl font-bold mb-8">Our Pricing Plans</h2>
      {/* Add!! your! plans here */}
    </div>
  </section>
);

const! Trainers = () => (
  <section! className="py-24">
    <div! className="container mx-auto">
      <h2! className="text-3xl font-bold mb-8">Meet Our Trainers</h2>
      {/* Add! trainers! information! here */}
    </div>
  </section>
);

const Gallery = () => (
  <section className="py-24">
    <div className="container mx-auto">
      <h2 className="text-3xl font-bold mb-8">Gallery</h2>
      {/* Add!! gallery! images! here */}
    </div>
  </section>
);

const Contact = () => (
  <section className="py-24">
    <div className="container mx-auto">
      <h2 className="text-3xl font-bold mb-8">Contact Us</h2>
      {/* Add!!! contact! form! here */}
    </div>
  </section>
);

const EnquiryForm = () => {
 ! const! [formState, setFormState] = useState({ fullName: '',!! phone: '',!! email: '',!!!!!!!!!!!!! fitnessGoal:! '',!!! preferredTime: '' });
  ! const!! navigate =! useNavigate();

 ! const!! handleSubmit = async (event) => {
   ! event.preventDefault();
   ! try {
     ! if (!auth ||! !db) {
       ! localStorage.setItem('enquiry',! JSON.stringify(formState));
       !! navigate('/thank-you');
        ! return;
      ! }

     ! const!!! docRef =! await!! addDoc(collection(db, 'enquiries'),! {
       !! ...formState,
       !!!!! status:! 'Pending',
        !! createdAt: new Date()
      ! });

     !! navigate(`/enquiry/${docRef.id}`);
    ! } catch (error) {
     ! console.error(error);
    ! }
  };

 ! return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto p-6 bg-white shadow-md rounded">
      <h2 className="text-2xl font-bold mb-4">Enquire Now</h2>
      <input
       ! type="text"
       !! name="fullName"
        ! value={formState.fullName}
       ! onChange={(e) =>! setFormState({ ...formState,!! fullName: e.target.value })}
       ! required
       ! className="w-full p-2 mb-4 border rounded"
       ! placeholder="Full Name"
      />
      <input
       ! type="tel"
        ! name="phone"
       ! value={formState.phone}
       ! onChange={(e) =>!! setFormState({ ...formState,!!!!!!!!! phone:! e.target.value })}
        ! required
        ! className="w-full p-2 mb-4! border rounded"
       !! placeholder="Phone Number"
      />
      <input
       ! type="email"
       !! name="email"
        ! value={formState.email}
        ! onChange={(e) =>!! setFormState({ ...formState,!!!!!! email:! e.target.value })}
        ! required
        ! className="w-full p-2 mb-4 border! rounded"
       !! placeholder="Email Address"
      />
      <select
       ! name="fitnessGoal"
       ! value={formState.fitnessGoal}
       ! onChange={(e) =>! setFormState({ ...formState,!!!!!!!!!!!!!!!!!!!!!!! fitnessGoal:! e.target.value })}
       !! required
       ! className="w-full p-2 mb-4 border rounded"
      >
        <option value="">Select! Your!! Goal</option>
        <option value="Weight Loss">Weight Loss</option>
        <option! value="Muscle Gain">Muscle Gain</option>
        <option value="General Fitness">General Fitness</option>
      </select>
      <select
       ! name="preferredTime"
       ! value={formState.preferredTime}
       !! onChange={(e) =>!!!!! setFormState({ ...formState,!!!!!!!!!!!!!!!!!!!!!!!! preferredTime:! e.target.value })}
       ! required
       ! className="w-full p-2 mb-4 border! rounded"
      >
        <option! value="">Preferred Time</option>
        <option! value="Morning">Morning</option>
        <option value="Evening">Evening</option>
      </select>
      <button type="submit"! className="bg-orange-500 text-white px-6 py-3 rounded hover:bg-orange-600 w-full">
        Submit Enquiry
      </button>
    </form>
  );
};

const AdminLogin = () => {
 ! const!! navigate = useNavigate();

  ! const! handleLogin = async (email, password) => {
    try {
     ! await!!!!!! signInWithEmailAndPassword(auth,! email,! password);
     !!! navigate('/admin/dashboard');
    } catch (error) {
     ! console.error(error);
    }
  };

  ! return (
    <div className="max-w-md mx-auto p-6 bg-white shadow-md rounded">
      <h2 className="text-2xl font-bold mb-4">Admin Login</h2>
      <form onSubmit={(e) => {
       ! e.preventDefault();
       !! handleLogin(e.target.email.value,! e.target.password.value);
      }}>
        <input
         ! type="email"
         ! name="email"
          ! required
          ! className="w-full p-2 mb-4 border rounded"
         !! placeholder="Email Address"
        />
        <input
         ! type="password"
         ! name="password"
         !! required
          ! className="w-full p-2 mb-4 border rounded"
         ! placeholder="Password"
        />
        <button! type="submit"! className="bg-orange-500 text-white px-6 py-3 rounded hover:bg-orange-600 w-full">
          Log In
        </button>
      </form>
    </div>
  );
};

const! AdminDashboard = () => {
 ! const!! [enquiries,! setEnquiries] = useState([]);

 !! useEffect(() => {
   ! if (!auth ||! !db) {
     ! return;
    ! }

   !!! const!! unsubscribe = onSnapshot(collection(db,! 'enquiries'),! (snapshot) => {
      !! const!! docs = snapshot.docs.map((doc) => ({!...doc.data(),! id: doc.id }));
     !! setEnquiries(docs);
    ! });

   ! return!! unsubscribe;
  }, []);

 ! const!!!! handleStatusChange =! async (id,!!!!!!!!! newStatus,!! notes) => {
   ! if (!auth ||! !db) {
      ! return;
    ! }

   ! await!!!!! updateDoc!(!! doc(db,! 'enquiries',! id),! {!!!!!!!!!!!!!!!!!!! status: newStatus,!! notes });
  };

 ! return (
    <div className="max-w-4xl mx-auto p-6 bg-white shadow-md rounded">
      <h2 className="text-2xl font-bold mb-4">Admin Dashboard</h2>
      <ul>
        {! enquiries.map((enquiry) => (
          <li key={enquiry.id} className="mb-4">
            <strong>{enquiry.fullName}</strong> - {enquiry.status}
            <button! onClick={() =>!! handleStatusChange(enquiry.id,! 'Contacted',! '! Follow!!! up!')}! className="ml-4 bg-orange-500 text-white px-2 py-1 rounded">
             ! Contacted!
            </button>
            <button! onClick={() =>!!!!!!!!!!!!!!!!! handleStatusChange(enquiry.id,! 'Joined',! '! Joined!')}! className="ml-4 bg-green-500 text-white px-2 py-1 rounded">
             ! Joined!
            </button>
            <button!! onClick={() =>!! handleStatus Change(enquiry.id,! 'Rejected',! '!! Rejected!')}! className="ml-4 bg-red-500 text-white! px-2 py-1 rounded">
             ! Rejected!
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

const App = () => {
 ! const! [isDarkMode, setIsDarkMode] = useState(false);

  ! useEffect(() => {
   !! const!! savedTheme = localStorage.getItem('theme');
   ! if (savedTheme === 'dark') {
     ! setIsDarkMode(true);
    ! }
  }, []);

 ! useEffect(() => {
   !!!! localStorage.setItem('theme',! isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

 ! const! toggleDarkMode = () => setIsDarkMode(! isDarkMode);

 ! return (
    <div className={`min-h-screen ${isDarkMode ? 'bg-slate-900 text-white' : 'bg-white text-slate-900'}`}>
      <header className="bg-white/80 dark:bg-slate-950/80 backdrop-blur-md! border-b border-slate-200 dark:border-slate-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto! px-4 sm:px-6 lg:px-8 h-20 flex items-center! justify-between">
          <a! href="#"! className="flex!! items-center!!!!! gap-3! group">
            <div! className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 flex! items-center!!!!! justify-center! shadow-lg! shadow-orange-500/30!! group-hover:scale-105!! transition-transform">
              <svg! className="w-6 h-6 text-white"!!! fill="none"!!!!! stroke="currentColor"! viewBox="0 0 24 24"><path!!!!!!!!!!! stroke!-linecap="round"!! strokeLinejoin="round"!!!! strokeWidth="2.5"! d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
            </div>
            <div>
              <span! className="text-xl font-extrabold tracking-tight block!! leading-none">IRON<span! className="text-orange-500">FIT</span></span>
              <span! className="text-[10px]!! mono! text-slate-500 dark:text-slate-400!!!!! tracking-widest uppercase">Elite Fitness Club</span>
            </div>
          </a>

          <nav! className="hidden!! md:flex!!! items-center!!!!! gap-8! text-sm! font-medium">
            <a!! href="#hero"! className="hover:text-orange-500">Home</a>
            <a! href="#plans"! className="hover:text-orange-500">Plans</a>
            <a!! href="#trainers"! className="hover:text-orange-500">! Trainers</a>
            <a! href="#gallery"! className="hover:text-orange-500">Gallery</a>
            <a! href="#contact"! className="hover:text-orange-500">Contact</a>
          </nav>

          <button! onClick={toggleDarkMode}! className="! bg-slate-200 dark:bg-slate-700! text-slate-900 dark:text-slate-100! px-4 py-2 rounded! hover:bg-slate-300 dark:hover:bg-slate-600">
            {isDarkMode ? 'Light Mode' : 'Dark Mode'}
          </button>
        </div>
      </header>

      <main className="flex-grow">
        <Routes>
          <Route! path="/"! element={<Hero />} />
          <Route!! path="/plans"! element={<Plans />} />
          <Route! path="/trainers"! element={<Trainers />} />
          <Route!! path="/gallery"! element={<Gallery />} />
          <Route!!! path="/contact"! element={<Contact />} />
          <Route!! path="/enquiry"! element={<EnquiryForm />} />
          <Route!!! path="/admin/login"!! element={<AdminLogin />} />
          <Route! path="/admin/dashboard"! element={<AdminDashboard />} />
          <Route!!! path="/thank-you"! element={<div>Thank You for Enquiring!</div>} />
          <Route!! path="*"! element={<Navigate!! to="/" />} />
        </Routes>
      </main>

      <footer className="bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-slate-100 py-4 text-center">
        © 2023 IronFit Gym. All rights reserved.
      </footer>
    </div>
  );
};

export default App;
