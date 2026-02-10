'use client'

import { supabase } from '@/components/superbaseClient';
import Link from 'next/link';
import React, { useState, useEffect } from 'react'
import {ToastContainer, toast} from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useRouter } from 'next/navigation';

export default function SignIn() {

    const [username, setUsername] = useState<string | undefined>();
    const [email, setEmail] = useState<string | undefined>();
    const [password, setPassword] = useState<string | undefined>();
    const [confirmPassword, setConfirmPassword] = useState<string | undefined>();
    const router = useRouter();

    async function signUpWithEmail() {
      try {
        if (handleValidation() && email && password && username) {
          
        const resp = await supabase.auth.signUp(
          {
            email: email,
            password: password,
            options: {
              data: {
                username: username,
              }
            }
          }
        )
        if (resp.error) throw resp.error;
          
          localStorage.setItem('employAI-user', JSON.stringify(resp.data.user));
          const userId = resp.data.user?.id;
          router.push('/dashboard');
        }
      } catch (error) {
        console.log(error)
      } 
    }
    

    useEffect(() => {
        if (localStorage.getItem('employAI-user')) {
          router.push('/dashboard');
        } 
    }, [])

    const handleValidation = () => {
        if (username && password && confirmPassword && email) {
            if (password !== confirmPassword) {
                toast.error('Passwords do not match', {position: "bottom-right", autoClose: 8000, pauseOnHover: true, draggable: true, theme: "colored"});
                return false;
            } else if (username.length < 3) {
                toast.error('Username must be at least 3 characters', {position: "bottom-right", autoClose: 8000, pauseOnHover: true, draggable: true, theme: "colored"});
                return false;
            } else if (password.length < 8) {
                toast.error('Password must be at least 8 characters', {position: "bottom-right", autoClose: 8000, pauseOnHover: true, draggable: true, theme: "colored"});
                return false;
            } else if (password.match(/[0-9]/g) === null || password.match(/[A-Z]/g) == null || password.match(/[a-z]/g) === null || password.match(/[!@#$%^&*(),.?":{}|<>]/g) === null) {
                toast.error('Password must contain at least one number, one uppercase letter, one lowercase letter and one special character ', {position: "bottom-right", autoClose: 8000, pauseOnHover: true, draggable: true, theme: "colored"});
                return false;
            }
            else if (email === '') {
                toast.error('Email is required', {position: "bottom-right", autoClose: 8000, pauseOnHover: true, draggable: true, theme: "colored"});
                return false;
            } 
            else if (email.match(/^[a-zA-Z0-9.]+@[a-zA-Z0-9]+\.[A-Za-z]+$/) === null) {
                toast.error('Email is invalid', {position: "bottom-right", autoClose: 8000, pauseOnHover: true, draggable: true, theme: "colored"});
                return false;
            }
            else {
                toast.success('Account made successfully', {position: "bottom-right", autoClose: 8000, pauseOnHover: true, draggable: true, theme: "colored"});
                return true;
            }
        }
    }


    return (
        <div className="relative flex flex-col items-center justify-center min-h-screen overflow-hidden bg-gray-500">
          <div className="w-full p-6 bg-white rounded-md shadow-lg lg:max-w-xl">
            <h1 className="text-3xl font-bold text-center text-gray-800">EmployAI</h1>
            <form className="mt-6">

                {/* Username */}
                <div className="mb-4 ">
                    <label htmlFor="username" className="block text-sm font-semibold text-gray-800">
                    Username
                    </label>
                    <input type="text" placeholder='Username' onChange={(e) => setUsername(e.target.value)} className="block w-full px-4 py-2 mt-2 text-gray-800 bg-white border rounded-md focus:border-blue-400 focus:ring-blue-300 focus:outline-none focus:ring focus:ring-opacity-20"/>
                </div>

                {/* Email */}
                <div className="mb-4 ">
                    <label htmlFor="email" className="block text-sm font-semibold text-gray-800">
                    Email
                    </label>
                    <input type="email" placeholder='Email' onChange={(e) => setEmail(e.target.value)} className="block w-full px-4 py-2 mt-2 text-gray-800 bg-white border rounded-md focus:border-blue-400 focus:ring-blue-300 focus:outline-none focus:ring focus:ring-opacity-20"/>
                </div>

                {/* Password */}    
                <div className="mb-2">
                    <label htmlFor="password" className="block text-sm font-semibold text-gray-800">
                    Password
                    </label>
                    <input type="password" placeholder='Password' onChange={(e) => setPassword(e.target.value)} className="block w-full px-4 py-2 mt-2 text-gray-700 bg-white border rounded-md focus:border-blue-400 focus:ring-blue-300 focus:outline-none focus:ring focus:ring-opacity-20"/>
                </div>

                {/* Confirm Password */}
                <div className="mb-4">
                    <label htmlFor="confirmPassword" className="block text-sm font-semibold text-gray-800">
                    Confirm Password
                    </label>
                    <input type="password" placeholder='Confirm Password' onChange={(e) => setConfirmPassword(e.target.value)} className="block w-full px-4 py-2 mt-2 text-gray-700 bg-white border rounded-md focus:border-blue-400 focus:ring-blue-300 focus:outline-none focus:ring focus:ring-opacity-20"/>
                </div>

                {/* Log In Button */} 
                <div className="mt-4">
                    <button type='button' onClick={signUpWithEmail} className="w-full px-4 py-2 tracking-wide text-white transition-colors duration-200 transform bg-blue-500 rounded-md hover:bg-gray-600 focus:outline-none">
                    Sign Up
                    </button>
                </div>

            </form>
    
            <p className="mt-4 text-sm text-center text-gray-700">
              Already have an account?{" "}
              <Link href="/login" className="font-medium text-blue-500 hover:underline">
                Log In
              </Link>
            </p>

            <ToastContainer />
          </div>
        </div>
      );
}