'use client'

import { useRouter } from 'next/navigation';
import { supabase } from '@/components/superbaseClient';
import Link from 'next/link';
import React, { useState, useEffect} from 'react'
import {ToastContainer, toast} from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';



export default function ChangePassword() {

    const [email, setEmail] = useState<string | undefined>();
    const [password, setPassword] = useState<string | undefined>();
    const [confirmPassword, setConfirmPassword] = useState<string | undefined>();

    const router = useRouter();

    async function changePassword() {
        try{
            
          if(handleValidation() && password && confirmPassword){
           
            //console.log(confirmPassword);
            let userDataJSON = localStorage.getItem('employAI-user');
            let userData = JSON.parse(String(userDataJSON));
            //console.log(userData);
            
           const { data, error } = await supabase.auth.updateUser({
                email: userData.email,
                password: confirmPassword
            })
  
            //console.log(data);
            
            router.push('/dashboard')
          }
        }
        catch (error){
          console.log(error)
        } 
      }
  
    const handleValidation = () => {
        if (password && confirmPassword) {
            if (password !== confirmPassword) {
                toast.error('Passwords do not match', {position: "bottom-right", autoClose: 8000, pauseOnHover: true, draggable: true, theme: "colored"});
                return false;
            } else if (password.length < 8) {
                toast.error('Password must be at least 8 characters', {position: "bottom-right", autoClose: 8000, pauseOnHover: true, draggable: true, theme: "colored"});
                return false;
            } else if (password.match(/[0-9]/g) === null || password.match(/[A-Z]/g) == null || password.match(/[a-z]/g) === null || password.match(/[!@#$%^&*(),.?":{}|<>]/g) === null) {
                toast.error('Password must contain at least one number, one uppercase letter, one lowercase letter and one special character ', {position: "bottom-right", autoClose: 8000, pauseOnHover: true, draggable: true, theme: "colored"});
                return false;
            }else {
                return true;
            }
        }
    }


return (
    <div className="relative flex flex-col items-center justify-center min-h-screen overflow-hidden bg-gray-500">
    <div className="w-full p-6 bg-white rounded-md shadow-lg lg:max-w-xl">
        <h1 className="text-3xl font-bold text-center text-gray-800">EmployAI</h1>
        <form className="mt-6">

        {/* New Password */}
        <div className="mb-4 ">
            <label htmlFor="password" className="block text-sm font-semibold text-gray-800">
            New Password
            </label>
            <input type="password" placeholder='Password' onChange={(e) => setPassword(e.target.value)} className="block w-full px-4 py-2 mt-2 text-gray-800 bg-white border rounded-md focus:border-blue-400 focus:ring-blue-300 focus:outline-none focus:ring focus:ring-opacity-20"/>
        </div>

        {/* Confirm Password */}    
        <div className="mb-2">
            <label htmlFor="password" className="block text-sm font-semibold text-gray-800">
            Confirm Password
            </label>
            <input type="password" placeholder='Password' onChange={(e) => setConfirmPassword(e.target.value)} className="block w-full px-4 py-2 mt-2 text-gray-700 bg-white border rounded-md focus:border-blue-400 focus:ring-blue-300 focus:outline-none focus:ring focus:ring-opacity-20"/>
        </div>



        {/* Confirm Button */} 
        <div className="mt-4">
            <button type="button" onClick={changePassword} className="w-full px-4 py-2 tracking-wide text-white transition-colors duration-200 transform bg-blue-500 rounded-md hover:bg-gray-600 focus:outline-none ">
            Confirm
            </button>
        </div>

        </form>

        <ToastContainer />
    </div>
    </div>
);

}

