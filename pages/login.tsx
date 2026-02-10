'use client'

import { useRouter } from 'next/navigation';
import { supabase } from '@/components/superbaseClient';
import Link from 'next/link';
import React, { useState, useEffect} from 'react'
import {ToastContainer, toast} from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


export default function Login() {

    const [email, setEmail] = useState<string | undefined>();
    const [password, setPassword] = useState<string | undefined>();
    const router = useRouter();




    async function logInWithEmail() {
        try{
        if(handleValidation() && email && password){
            const resp = await supabase.auth.signInWithPassword({
            email: email,
            password: password,
            });
            if(resp.error) throw resp.error;
            localStorage.setItem('employAI-user', JSON.stringify(resp.data.user));
            const userId = resp.data.user?.id;
            console.log(userId);
            router.push('/dashboard');
        }
        }
        catch (error){
            console.log(error)
            toast.error('Email or Password is incorrect', {position: "bottom-right", autoClose: 8000, pauseOnHover: true, draggable: true, theme: "colored"});
        } 
    }


    useEffect(() => {
        if (localStorage.getItem('employAI-user')) {
          router.push('/dashboard');
        } 
    }, [])

    const getUser = async () => {
        const { data, error } = await supabase.auth.getUser();
        if (!data) {
        toast.error('Email and Password is incorrect', {position: "bottom-right", autoClose: 8000, pauseOnHover: true, draggable: true, theme: "colored"});
        } 
    }

    const handleValidation = () => {
        if (email === "" || password === "") {
        toast.error('Email and Password is required', {position: "bottom-right", autoClose: 8000, pauseOnHover: true, draggable: true, theme: "colored"});
        return false;
        } 
        getUser()
        return true;
    }

        return (
            <div className="relative flex flex-col items-center justify-center min-h-screen overflow-hidden bg-gray-500">
            <div className="w-full p-6 bg-white rounded-md shadow-lg lg:max-w-xl">
                <h1 className="text-3xl font-bold text-center text-gray-800">EmployAI</h1>
                <form className="mt-6">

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

                {/* Forgot Password */} 
                <Link href="/forget" className="text-xs text-blue-600 hover:underline">
                    Forget Password?
                </Link>

                {/* Log In Button */} 
                <div className="mt-2">
                    <button type="button" onClick={logInWithEmail} className="w-full px-4 py-2 tracking-wide text-white transition-colors duration-200 transform bg-blue-500 rounded-md hover:bg-gray-600 focus:outline-none ">
                    Login
                    </button>
                </div>

                </form>
        
                <p className="mt-4 text-sm text-center text-gray-700">
                Don&apos;t have an account?{" "}
                <Link href="/signup" className="font-medium text-blue-500 hover:underline">
                    Sign up
                </Link>
                </p>

                <ToastContainer />
            </div>
            </div>
        );
}