import React from "react";
import { useNavigate, Link } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = React.useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    photoURL: "",
  });
  const [showPassword, setShowPassword] = React.useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = React.useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];
    if (users.some((user) => user.email === formData.email)) {
      alert("Email already registered!");
      return;
    }

    const newUser = { ...formData };
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("loggedInUser", JSON.stringify(newUser));

    alert("Registration Successful!");
    navigate("/profile");
  };

  const inputClasses =
    "w-full bg-white/20 text-white placeholder-white py-3 px-4 rounded-xl border border-white/50 focus:border-white focus:ring-2 focus:ring-white/50 focus:outline-none transition-all duration-300 font-medium tracking-wide shadow-inner shadow-black/10";

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-indigo-800 to-purple-900 relative overflow-hidden">
      <div className="absolute top-10 left-10 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob"></div>
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-2000"></div>

      <div className="relative max-w-sm w-full bg-white/10 backdrop-blur-xl rounded-[30px] p-8 sm:p-10 border border-white/30 shadow-2xl shadow-black/40 z-10">
        <div className="text-center font-extrabold text-3xl text-white tracking-widest uppercase mb-8 drop-shadow-lg">
          Register
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <input
            required
            className={inputClasses}
            type="text"
            name="fullName"
            placeholder="Full Name"
            onChange={handleChange}
            value={formData.fullName}
          />

          <input
            className={inputClasses}
            type="text"
            name="photoURL"
            placeholder="Photo URL (Optional)"
            onChange={handleChange}
            value={formData.photoURL}
          />

          <input
            required
            className={inputClasses}
            type="email"
            name="email"
            placeholder="E-Mail"
            onChange={handleChange}
            value={formData.email}
          />

          <div className="relative">
            <input
              required
              className={`${inputClasses} pr-12`}
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              onChange={handleChange}
              value={formData.password}
              minLength={6}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white transition-colors"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>

          <div className="relative">
            <input
              required
              className={`${inputClasses} pr-12`}
              type={showConfirmPassword ? "text" : "password"}
              name="confirmPassword"
              placeholder="Confirm Password"
              onChange={handleChange}
              value={formData.confirmPassword}
              minLength={6}
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white transition-colors"
              aria-label={
                showConfirmPassword
                  ? "Hide confirm password"
                  : "Show confirm password"
              }
            >
              {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-teal-400 to-cyan-500 text-white font-extrabold py-3 rounded-full shadow-2xl shadow-black/30 transition-transform duration-300 hover:scale-[1.02] active:scale-[0.98] mt-6 uppercase tracking-wider"
          >
            Register Now
          </button>

          <p className="text-center text-white/90 mt-6">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-yellow-300 font-bold hover:text-yellow-400 transition-colors ml-1 underline underline-offset-4"
            >
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Register;
