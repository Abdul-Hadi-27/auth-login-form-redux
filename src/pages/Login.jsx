import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { clearError, loginUser } from "../redux/authSlice";
import { Link, useNavigate } from "react-router-dom";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { error, isAuthenticated } = useSelector((state) => state.auth);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const handleLogin = (e) => {
    e.preventDefault();
    dispatch(
      loginUser({
        email,
        password,
      })
    );
    setEmail("");
    setPassword("");
  };
  useEffect(() => {
    if (isAuthenticated) {
      navigate("/dashboard");
    }
  }, [isAuthenticated, navigate]);

  return (
    <div className="flex flex-col   justify-center ">
      <div className="border-2 m-auto border-emerald-500 flex flex-col  items-center justify-center w-150 h-75 gap-y-8 p-8 ">
        {error && (
          <p
            className="login-error text-red-500"
            onClick={() => dispatch(clearError())}
          >
            {error}
          </p>
        )}
        <form className="flex flex-col gap-y-4 w-full" onSubmit={handleLogin}>
          <input
            className="w-full outline-none
             border
             border-emerald-700 py-2 px-4"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
            }}
            placeholder="enter email"
          />
          <input
            className="w-full  outline-none
             border
             border-emerald-700 py-2 px-4"
            type="password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
            }}
            placeholder="enter password"
          />
          <button
            type="submit"
            className="border-emerald-700  border-2 px-6 py-2 active:scale-95 cursor-pointer transition font-extralight rounded-lg text-lg"
          >
            Login
          </button>
        </form>
        {isAuthenticated && <p>Login Successful ✅</p>}
      </div>
      <div className="flex gap-x-5 items-center justify-center mt-2">
        <p className="text-xl ">New user?</p>
        <Link
          to="/register"
          className="px-3 py-1 transition active:scale-95 bg-red-400 hover:bg-rose-400"
        >
          Register Now!
        </Link>
      </div>
    </div>
  );
};

export default Login;
