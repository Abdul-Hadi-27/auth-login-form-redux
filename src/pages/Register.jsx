import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { clearError, registerUser } from "../redux/authSlice";
import { toast } from "react-toastify";

const Register = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { error } = useSelector((state) => state.auth);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [success, setSuccess] = useState(false);
  const handleRegister = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !password.trim()) {
  toast.error("All fields are required");
  return;
}
    dispatch(
      registerUser({
        name,
        email,
        password,
      })
    );
    setSuccess(true);
    setName("");
    setEmail("");
    setPassword("");
  };
  useEffect(() => {
    if (success && !error) {
      navigate("/");
      toast.success('Registered Successfully, Redirecting to  Login Page')
    }
  }, [success, error, navigate]);
  return (
    <div className="flex flex-col  justify-center">
      <div className="flex flex-col  items-center m-auto  w-140  border-2">
        <h1 className="text-4xl">Register</h1>
        {error && (
          <p
            className="text-red-500 mt-2 cursor-pointer"
            onClick={() => {
              dispatch(clearError());
            }}
          >
            {error}
          </p>
        )}
         <form  onSubmit={handleRegister}
         className="flex flex-col gap-y-5 w-full p-6">
            <input value={name}
            onChange={(e)=>{
                setName(e.target.value)
            }}
             type="text"  className="px-4 py-2 outline-none border capitalize border-emerald-500 rounded-lg"  placeholder="enter full name" />
            <input  value={email}
            onChange={(e)=>{
                setEmail(e.target.value)
            }}
             type="email" className="px-4 py-2 outline-none border border-emerald-500 rounded-lg"  placeholder="enter email" />
            <input  value={password}
            onChange={(e)=>{
                setPassword(e.target.value)
            }}
             type="password" className="px-4 py-2 outline-none border border-emerald-500 rounded-lg"  placeholder="enter password" />
             <button
            type="submit"
            className="border-sky-700 border-2 px-6 py-2 active:scale-95 transition rounded-lg"
          >
            Register
          </button>
         </form>
          <div className="flex mb-4 gap-x-5 items-center justify-center ">
        <p className="text-xl">Already registered?</p>
        <Link
          to="/"
          className="px-5  rounded py-1 active:scale-95 bg-emerald-500 hover:bg-emerald-600"
        >
          Login
        </Link>
      </div>
      </div>


    </div>
  );
};

export default Register;
