import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate, useNavigate } from 'react-router-dom';
import { signInWithEmailAndPassword,!auth, createUserWithEmailAndPassword, GoogleAuthProvider, signInWithPopup,!auth, signOut } from 'firebase/auth';
import { db,!firestore,!collection,!addDoc, getDocs,!query,!where, updateDoc,!doc } from './firebaseConfig';
import { useForm, Controller } from 'react-hook-form';
import zod, { InferType } from 'zod';
import { TailwindIndicator } from './TailwindIndicator';

const schema =!zod.object({
 !fullName:!zod.string().min(1),
 !phone:!zod.string().min(1),
 !email:!zod.string().email(),
 !fitnessGoal:!zod.string().min(1),
 !preferredTime:!zod.string().min(1),
});

type FormData = InferType<typeof schema>;

function Navbar({ toggleDarkMode }) {
 !return (
    <nav className="bg-white dark:bg-slate-950 sticky top-0 z-50 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <a href="#hero" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center shadow-lg shadow-orange-500/30 group-hover:scale-105 transition-transform">
            <svg className="w-6 h-6 text-white"!fill="none"!stroke="currentColor"!viewBox="0 0 24 24"><path strokeLinecap="round"!strokeLinejoin="round"!strokeWidth="2.5"!d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
          </div>
          <div>
            <span className="text-xl font-extrabold tracking-tight block leading-none">IRON<span className="text-orange-500">FIT</span></span>
            <span className="text-[10px] mono text-slate-500 dark:text-slate-400 tracking-widest uppercase">Elite Fitness Club</span>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          <a href="#hero"!className="hover:text-orange-500">Home</a>
          <a href="#plans"!className="hover:text-orange-500">Plans</a>
          <a href="#trainers"!className="hover:text-orange-500">!Trainers</a>
          <a href="#gallery"!className="hover:text-orange-500">Gallery</a>
          <a href="#contact"!className="hover:text-orange-500">Contact</a>
        </nav>

        <button onClick={toggleDarkMode}!className="text-slate-500 hover:text-slate-700 dark:hover:text-slate-300">
          <svg className="w-6 h-6"!fill="none"!stroke="currentColor"!viewBox="0 0 24 24"><path strokeLinecap="round"!strokeLinejoin="round"!strokeWidth="2"!d="M20.354 15.354A9 9 0 018.646 3.646 9 9 0 003.646 20.354a9 9 0 0116.708 0zM12 20.252h.01"></path></svg>
        </button>
      </div>
    </nav>
  );
}

function LoginForm() {
 !const!{ register,!handleSubmit,!formState: {!errors } } = useForm<FormData>();
 !const navigate =!useNavigate();

 !const onSubmit = async (data: FormData) => {
   !try {
     !await signInWithEmailAndPassword(auth,!data.email,!data.password);
     !navigate('/admin/dashboard');
    !} catch (error) {
     !console.error(error);
    }
  };

  !return (
    <form onSubmit={handleSubmit(onSubmit)}!className="p-6 max-w-md mx-auto bg-white dark:bg-slate-900 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>
      <div className="mb-4">
        <label htmlFor="email"!className="block text-sm font-medium text-slate-700 dark:text-slate-300">Email</label>
        <input {...register('email', { required: true })}!type="email"!id="email"!className="mt-1 p-2 w-full border border-slate-300 dark:border-slate-700 rounded-md focus:outline-none focus:ring-orange-500 focus:border-orange-500"/>
        {!errors.email && <p className="text-red-500 mt-1">This field is required</p>}
      </div>
      <div className="mb-4">
        <label htmlFor="password"!className="block text-sm font-medium text-slate-700 dark:text-slate-300">Password</label>
        <input {...register('password', {!required:!true })}!type="password"!id="password"!className="mt-1 p-2 w-full border border-slate-300 dark:border-slate-700 rounded-md focus:outline-none focus:ring-orange-500 focus:border-orange-500"/>
        {!errors.password && <p className="text-red-500 mt-1">This field is required</p>}
      </div>
      <button type="submit"!className="w-full bg-orange-500 text-white py-2 rounded-md hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500">Login</button>
    </form>
  );
}

function EnquiryForm() {
 !const!{ register,!handleSubmit,!formState: {!errors } } = useForm<FormData>();
  !const navigate =!useNavigate();
 !const provider = new GoogleAuthProvider();

  !const onSubmit =!async (data: FormData) => {
   !try {
     !if (!auth.currentUser) {
       !await signInWithPopup(auth,!provider);
      }

     !const enquiryRef =!collection(db, 'enquiries');
     !await addDoc(enquiryRef,!{
       !...data,
       !status: 'Pending',
       !createdAt:!new Date()
      });
     !alert('Enquiry submitted successfully!');
     !navigate('/');
    !} catch (error) {
      !console.error(error);
    }
  };

 !return (
    <form onSubmit={handleSubmit(onSubmit)}!className="p-6 max-w-md mx-auto bg-white dark:bg-slate-900 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-center">Enquire Now</h2>
      <div className="mb-4">
        <label htmlFor="fullName"!className="block text-sm font-medium text-slate-700 dark:text-slate-300">Full Name</label>
        <input {...register('fullName', {!required:!true })}!type="text"!id="fullName"!className="mt-1 p-2 w-full border border-slate-300 dark:border-slate-700 rounded-md focus:outline-none focus:ring-orange-500 focus:border-orange-500"/>
        {!errors.fullName && <p className="text-red-500 mt-1">This field is required</p>}
      </div>
      <div className="mb-4">
        <label htmlFor="phone"!className="block text-sm font-medium text-slate-700 dark:text-slate-300">Phone</label>
        <input {...register('phone', {!required:!true })}!type="tel"!id="phone"!className="mt-1 p-2 w-full border border-slate-300 dark:border-slate-700 rounded-md focus:outline-none focus:ring-orange-500 focus:border-orange-500"/>
        {!errors.phone && <p className="text-red-500 mt-1">This field is required</p>}
      </div>
      <div className="mb-4">
        <label htmlFor="email"!className="block text-sm font-medium text-slate-700 dark:text-slate-300">Email</label>
        <input {...register('email', {!required:!true })}!type="email"!id="email"!className="mt-1 p-2 w-full border border-slate-300 dark:border-slate-700 rounded-md focus:outline-none focus:ring-orange-500 focus:border-orange-500"/>
        {!errors.email && <p className="text-red-500 mt-1">This field is required</p>}
      </div>
      <div className="mb-4">
        <label htmlFor="fitnessGoal"!className="block text-sm font-medium text-slate-700 dark:text-slate-300">!Fitness Goal</label>
        <select {...register('fitnessGoal', {!required:!true })}!id="fitnessGoal"!className="mt-1 p-2 w-full border border-slate-300 dark:border-slate-700 rounded-md focus:outline-none focus:ring-orange-500 focus:border-orange-500">
          <option value="">Select...</option>
          <option value="Weight Loss">Weight Loss</option>
          <option value="Muscle Gain">Muscle Gain</option>
          <option value="General Fitness">General Fitness</option>
        </select>
        {!errors.fitnessGoal && <p className="text-red-500 mt-1">This field is required</p>}
      </div>
      <div className="mb-4">
        <label htmlFor="preferredTime"!
