import React from 'react';
import { Link } from 'react-router-dom';
import Login from './Login';
import { useForm } from "react-hook-form"

function Signup() {
   const {
      register,
      handleSubmit,
      formState: { errors },
    } = useForm()
  
    const onSubmit = (data) => console.log(data)
  return (
    <div className="flex h-screen items-center justify-center">
      {/* DaisyUI Modal (always visible because of 'open') */}
      <dialog open className="modal">
        <div className="modal-box w-[500px]">

          {/* Close button */}
          <form onSubmit={handleSubmit(onSubmit)} method="dialog">
            <Link
              to="/"
              className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
            >
              ✕
            </Link>

          <h3 className="font-bold text-lg">Signup</h3>

          {/* Name */}
          <div className="mt-4 space-y-2">
            <span>Name</span>
            <input
              type="text"
              placeholder="Enter Your Fullname"
              className="w-full px-3 py-2 border rounded-md outline-none"
               {...register("name", { required: true })}
            />
             <br/>
            {errors.name && <span className='text-sm text-red-500'>
            This field is required
            </span>}
          </div>

          {/* Email */}
          <div className="mt-4 space-y-2">
            <span>Email</span>
            <input
              type="email"
              placeholder="Enter Your Email"
              className="w-full px-3 py-2 border rounded-md outline-none"
               {...register("email", { required: true })}
            />
             <br/>
            {errors.email && <span className='text-sm text-red-500'>
            This field is required
            </span>}
          </div>

          {/* Password */}
          <div className="mt-4 space-y-2">
            <span>Password</span>
            <input
              type="password"
              placeholder="Enter Your Password"
              className="w-full px-3 py-2 border rounded-md outline-none"
               {...register("password", { required: true })}
            />
             <br/>
            {errors.password && <span className='text-sm text-red-500'>
            This field is required
            </span>}
          </div>

          {/* Buttons */}
          <div className="flex justify-between mt-6">
            <button className="bg-pink-500 text-white rounded-md px-4 py-2 hover:bg-pink-700 duration-200">
              Signup
            </button>

            <p className="text-sm">
              Have an account?{" "}
              <button 
              className="underline text-blue-500 cursor-pointer"
              onClick={()=>
                document.getElementById("my_modal_2").showModal()
              }>
                Login
              </button>
              <Login/>
            </p>
          </div>
          </form>
        </div>
      </dialog>
    </div>
  );
}

export default Signup;

