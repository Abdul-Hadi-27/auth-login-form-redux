import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom';
import { logoutUser } from '../redux/authSlice';
import { toast } from 'react-toastify';

const Profile = () => {
     const {currentUser,isAuthenticated}=useSelector((state)=>state.auth)
      const  navigate=useNavigate();
  const  dispatch=useDispatch();
  const handleLogout=()=>{
    dispatch(logoutUser())
    navigate('/')
    toast.success('Logged Out Successfully!')
  }

  return (
    <div className='h-[90%] flex flex-col m-auto w-125 bg-gray-700 border-4 border-emerald-500
     rounded-2xl'>
      
        <div className='flex flex-col gap-y-5 items-center'>
            <h1 className='text-4xl underline text-amber-500'>Profile</h1>
            <div className='flex flex-col'>
                <p className='text-2xl'>
                    <span >Name: </span>
                    <span>
                         {currentUser.name||"N/A"}
                    </span><br />
                    <span >Email: </span>
                    <span>
                         {currentUser.email||"N/A"}
                    </span> <br />
                <span className='text-green-400'>{isAuthenticated?"Logged in as User":''}</span>
                </p>
            </div>
             <div className="flex gap-x-10">
          <button
            onClick={() => navigate("/dashboard")}
            className="px-5 py-2 bg-emerald-500 hover:bg-emerald-600 rounded active:scale-95 transition cursor-pointer"
          >
            Back to Dashboard
          </button>

          <button
            onClick={handleLogout}
            className="px-5 cursor-pointer py-2 bg-red-500 hover:bg-red-600 rounded active:scale-95 transition"
          >
            Logout
          </button>
        </div>

        <p className=" mb-4 text-lg text-gray-500">
          🔒 This is a protected profile page
        </p>

        </div>
    </div>
  )
}

export default Profile