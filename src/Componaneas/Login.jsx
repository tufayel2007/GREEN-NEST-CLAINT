import React from "react";
import { useNavigate, Link } from "react-router-dom";
import { FcGoogle } from "react-icons/fc";
import { FaApple } from "react-icons/fa";
import { FaSquareGithub } from "react-icons/fa6";
import { Eye, EyeOff } from "lucide-react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { getAuth, signInWithPopup, GoogleAuthProvider } from "firebase/auth";
import { app } from "../FirebasseConfig";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [showPassword, setShowPassword] = React.useState(false);
  const [loading, setLoading] = React.useState(false);

  React.useEffect(() => {
    const user = JSON.parse(localStorage.getItem("loggedInUser"));
    if (user) navigate("/profile");
  }, [navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find(
      (u) => u.email === email && u.password === password
    );

    if (!user) {
      toast.error(" Invalid email or password!", { position: "top-center" });
      return;
    }

    const loggedInUser = {
      ...user,
      maskedPassword: "*".repeat(user.password.length),
      isSocial: false,
    };
    localStorage.setItem("loggedInUser", JSON.stringify(loggedInUser));
    toast.success("✅ Login Successful!", { position: "top-center" });
    navigate("/profile");
  };

  const handleGoogleLogin = async () => {
    const auth = getAuth(app);
    const provider = new GoogleAuthProvider();

    try {
      setLoading(true);
      const result = await signInWithPopup(auth, provider);

      const socialUser = {
        fullName: result.user.displayName || "Anonymous",
        email: result.user.email,
        photoURL: result.user.photoURL || "",
        isSocial: true,
      };

      localStorage.setItem("loggedInUser", JSON.stringify(socialUser));
      toast.success(" Google login successful!", { position: "top-center" });
      navigate("/profile");
    } catch (error) {
      console.error(error);
      toast.error(" Google login failed.", { position: "top-center" });
    } finally {
      setLoading(false);
    }
  };

  const handleUnavailableService = (serviceName) => {
    alert(` Thank you for your interest in logging in 😍.
This ${serviceName} service is not currently available in our project, 
We hope to have this service available soon.`);
  };

  const inputClasses =
    "w-full bg-white border-none px-5 py-3 rounded-xl mt-4 shadow-lg shadow-cyan-100 placeholder-gray-400 focus:outline-none focus:border-cyan-400 transition-all duration-200";

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gray-100">
      <ToastContainer />
      <div className="max-w-sm w-full bg-white bg-gradient-to-b from-white to-gray-50 rounded-[40px] p-8 border-4 border-white shadow-2xl shadow-blue-300/60 m-4">
        <div className="text-center font-black text-3xl text-blue-500">
          Login
        </div>

        <form onSubmit={handleSubmit} className="mt-5">
          <input
            required
            type="email"
            placeholder="E-mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputClasses}
          />

          <div className="relative">
            <input
              required
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`${inputClasses} pr-12`}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-600 hover:text-gray-800"
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>

          <div className="mt-2 ml-2.5">
            <Link
              to="/forgot-password"
              className="text-xs text-blue-600 hover:underline"
            >
              Forgot Password?
            </Link>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="block w-full font-bold bg-gradient-to-r from-blue-500 to-cyan-500 text-white py-3.5 my-5 mx-auto rounded-xl shadow-xl shadow-blue-300/70 border-none cursor-pointer transition-all duration-200 ease-in-out hover:scale-[1.03] active:scale-[0.95] disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Loading..." : "Login"}
          </button>
        </form>

        <div className="mt-6">
          <span className="block text-center text-xs text-gray-400">
            Or login with
          </span>
          <div className="flex justify-center gap-4 mt-1.5">
            <button
              onClick={handleGoogleLogin}
              className="bg-gray-800 border-4 border-white p-2 rounded-full w-10 h-10 grid place-content-center shadow-lg shadow-blue-300/50 hover:scale-125 active:scale-90"
            >
              <FcGoogle />
            </button>
            <button
              onClick={() => handleUnavailableService("GitHub")}
              className="bg-white border-4 border-white p-2 rounded-full w-10 h-10 grid place-content-center shadow-lg shadow-blue-300/50 hover:scale-125 active:scale-90"
            >
              <FaSquareGithub />
            </button>
            <button
              onClick={() => handleUnavailableService("Apple")}
              className="bg-orange-300 border-4 border-white p-2 rounded-full w-10 h-10 grid place-content-center shadow-lg shadow-blue-300/50 hover:scale-125 active:scale-90"
            >
              <FaApple />
            </button>
          </div>
        </div>

        <div className="text-center mt-4">
          No account?{" "}
          <Link to="/register" className="font-bold text-blue-600 underline">
            Register
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
