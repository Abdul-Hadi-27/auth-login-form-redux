import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { logoutUser } from "../redux/authSlice";
import { toast } from "react-toastify";

const Dashboard = () => {
  const { currentUser } = useSelector((state) => state.auth);
  const  navigate=useNavigate();
  const  dispatch=useDispatch();
  const handleLogout=()=>{
    dispatch(logoutUser())
    toast.success('Logged Out Successfully!')
    navigate('/')
  }

  return (
    <div className="flex flex-col ">
      <div className="flex flex-col gap-y-5 m-auto text-center">
        <h1 className="text-3xl">Welcome, {currentUser.name||"User"}👋🏼</h1>
          <p className="text-gray-400 text-lg">
          You are logged in and viewing a protected dashboard.
        </p>
      </div>
      <div className="flex m-auto gap-x-15 mt-10">
        <Link className="bg-blue-500 px-5 py-2 font-bold text-lg rounded active:scale-95 transition cursor-pointer"
         to='/profile'>Go to Profile</Link>
        <button className="bg-red-500 px-5 py-2 font-bold text-lg rounded active:scale-95 transition cursor-pointer"
         onClick={handleLogout}>LogOut</button>
      </div>
       {/* Protected hint */}
        <p className="text-sm text-center mt-10 text-gray-500">
          🔒 This page is protected using ProtectedRoute
        </p>
    </div>
  );
};

export default Dashboard;
