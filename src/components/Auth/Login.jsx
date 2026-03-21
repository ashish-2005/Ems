import React, { useState } from "react";

const Login = () => {

      const [email, setemail] = useState('')
      const [password, setpassword] = useState('')
  
  const submitHandler = (e)=>{
    e.preventDefault()
    console.log("email is", email)
    console.log("password is",password)

    setemail("")
    setpassword("")
  }
  return (
    <div className='flex h-screen w-screen items-center justify-center'>
      <div className='border-2 border-red-600 p-8 rounded'>
        <form onSubmit={(e)=>{
          submitHandler(e)
        }} className='flex flex-col items-center justify-center gap-4'>
          
          <input 
          value={email}
          onChange={(e)=>{
             setemail(e.target.value)
          }}
            required className='outline-none  bg-transparent border-2 border-emerald-600 px-4 py-2 rounded' 
            type="email" 
            placeholder='Enter your email' 
          />

          <input
          onChange={(e)=>{
            setpassword(e.target.value)
          }}
           required className='outline-none bg-transparent border-2 border-emerald-600 px-4 py-2 rounded' 
            type="password" 
            placeholder='Enter your password' 
          />

          <button className='mt-4 px-6 py-2 bg-emerald-500 text-white rounded hover:bg-emerald-600'>
            Log in
          </button>

        </form>
      </div>
    </div>
  )
}

export default Login