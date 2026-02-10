'use client'

import { useRouter } from 'next/navigation';
import { supabase } from '@/components/superbaseClient';
import Link from 'next/link';
import React, { useState } from 'react'
import {ToastContainer, toast} from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function Forget() {

  const [email, setEmail] = useState<string | undefined>();
  const router = useRouter();

  async function resetPassword() {
    try{
      if(handleValidation() && email){
        // This has to be changed
        const resp = await supabase.auth.resetPasswordForEmail(email, {redirectTo: 'https://employai-git-featureayushsettings-dorsal.vercel.app/forgetchangeassword'});
        if(resp.error) throw resp.error;
        toast.success('Check your email for the reset link', {position: "bottom-right", autoClose: 8000, pauseOnHover: true, draggable: true, theme: "colored"});
      }
    }
    catch(error){
        console.log(error)
    } 
  }

  const getUser = async () => {
    const { data, error } = await supabase.auth.getUser();
    if (error) {
        console.log("here")
      toast.error('Email is incorrect', {position: "bottom-right", autoClose: 8000, pauseOnHover: true, draggable: true, theme: "colored"});
    } 
  }

  const handleValidation = () => {
    if (email === "" ) {
      toast.error('Email is required', {position: "bottom-right", autoClose: 8000, pauseOnHover: true, draggable: true, theme: "colored"});
      return false;
    } 
    getUser()

    return true;
  }

    return (
        <div className="relative flex flex-col items-center justify-center min-h-screen overflow-hidden bg-gray-500">
          <div className="w-full p-6 bg-white rounded-md shadow-lg lg:max-w-xl">
            <h1 className="text-3xl font-bold text-center text-gray-800">EmployAI</h1>
            <h3 className="text-lg font-bold text-center text-gray-800 mt-5">Recover your password</h3>
            <h5 className="text-sm text-center text-gray-800">You will receive an email to recover your password</h5>
            <form className="mt-6">

            {/* Email */}
            <div className="mb-4 ">
                <label htmlFor="email" className="block text-sm font-semibold text-gray-800">
                  Email
                </label>
                <input type="email" placeholder='Email' onChange={(e) => setEmail(e.target.value)} className="block w-full px-4 py-2 mt-2 text-gray-800 bg-white border rounded-md focus:border-blue-400 focus:ring-blue-300 focus:outline-none focus:ring focus:ring-opacity-20"/>
            </div>

            {/* Back To Login */} 
            <Link href="/login" className="text-xs text-blue-600 hover:underline">
                Back To Login
            </Link>


                {/* Send Button */} 
                <div className="mt-2">
                    <button type="button" onClick={resetPassword} className="w-full px-4 py-2 tracking-wide text-white transition-colors duration-200 transform bg-blue-500 rounded-md hover:bg-gray-600 focus:outline-none">
                    Send
                    </button>
                </div>

            </form>

            <ToastContainer />
          </div>
        </div>
      );
}