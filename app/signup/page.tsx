"use client"
import { useRouter } from "next/navigation"
import axios from "axios";
import { useState } from "react";

export default  function signup(){
    const router=useRouter();
    const [name,setName]= useState("");
    const [password,setPassword]=useState("");
    async function handleSubmit(){
                   const response=await axios.post("http://localhost:3000/api/v1/signup",{
                    name,
                    password
                   });
                   console.log(response);
                   router.push("/login");
                
    }
    return (
        <div className="flex flex-col justify-center items-center h-screen"> 
            <input placeholder="input a name" className="border-2 rounded-md p-2 m-2" type="text"
            onChange={(e)=>{
                setName(e.target.value)
            }}
            value={name}
            ></input>
            <input className="border-2 rounded-md p-2 m-2"  placeholder="enter password" type="password"
            onChange={(e)=>{
                setPassword(e.target.value)
            }}
            value={password}
            >
            </input>
            <button 
                onClick={handleSubmit}
            className="border-2 rounded-md p-2 m-2 bg-pink-200 text-black">
                Sign up
            </button>
        </div>
    )
}