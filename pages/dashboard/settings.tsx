'use client'

import { Inter } from 'next/font/google';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {useEffect, useState} from "react";
import { supabase } from '@/components/superbaseClient';
import {ToastContainer, toast} from 'react-toastify';




export default function Settings() {

  const router = useRouter();
  const [userEmail, setUserEmail] = useState('');
  const [username, setUsername] = useState('');

  useEffect(() => {
    
    let userDataJSON = localStorage.getItem('employAI-user');
    let userData = JSON.parse(String(userDataJSON));
    console.log(userData);
    setUserEmail(userData.email)
    setUsername(userData.user_metadata.username)
  
  }, [])

  const getUser= async () => {
    const { data, error } = await supabase.auth.getUser();
    if (!data) {
    toast.error('Email and Password is incorrect', {position: "bottom-right", autoClose: 8000, pauseOnHover: true, draggable: true, theme: "colored"});
    } 
}
  //Have to make database to store user details to store username and stuff
  return (
    <main className="flex h-full flex-col justify-center items-center bg-slate-200">
      <div className="fixed top-2 w-10/12 bg-white p-5 flex flex-row justify-between rounded-md shadow-lg">
        <h1 className="text-black">Settings</h1>
        <h4 className="text-sky-800 font-bold">{username}</h4>
      </div>

      <div className="flex absolute top-32 flex-col w-3/4 h-80 bg-white rounded-md shadow-lg" >
        <h2 className="font-bold text-black mx-5 mt-5 h-1/5">Access & Security</h2>
        <hr className = "w-full"></hr>
        <div className="flex flex-col w-full justify-center items-center h-4/5">
          <div className="flex flex-row w-full justify-evenly mb-10">
            <h4 className="font-semibold text-black ml-5">Sign-in Email</h4>
            <h4 className="text-black">{userEmail}</h4>
          </div>
          <div className="flex flex-row w-full justify-evenly mb-10">
            <h4 className="font-semibold text-black ml-5">Password</h4>
            <Link href = "/dashboard/changepassword" className="text-sky-500">Change Password</Link>
          </div>
        </div>
      </div>

      <div className="flex absolute bottom-40 flex-col w-3/4 h-80 bg-white rounded-md shadow-lg" >
        <h2 className="font-bold text-black mx-5 mt-5 h-1/5">Subscription</h2>
        <hr className = "w-full"></hr>
        <div className="flex flex-col w-full justify-center items-center h-4/5">
          <div className="flex flex-row w-full justify-evenly mb-10">
            <h4 className="font-semibold text-black ml-5">Current Subscription</h4>
            <h4 className="text-black">Free</h4>
          </div>
        </div>
      </div> 
      
    </main>
  )
}


