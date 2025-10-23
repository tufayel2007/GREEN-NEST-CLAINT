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
      alert(" Passwords do not match!");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];
    if (users.some((user) => user.email === formData.email)) {
      alert(" Email already registered!");
      return;
    }

    const newUser = { ...formData };
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("loggedInUser", JSON.stringify(newUser));

    alert(" Registration Successful!");
    navigate("/profile");
  };

  const inputClasses =
    "w-full bg-teal-500/80 text-white placeholder-white py-3 px-4 rounded-xl shadow-inner shadow-black/20 focus:ring-2 focus:ring-white focus:outline-none transition-all duration-300 font-medium tracking-wide";

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-blue-900">
      <div className="relative max-w-sm w-full bg-white bg-opacity-30 backdrop-blur-md rounded-[30px] p-6 sm:p-8 shadow-2xl shadow-black/50 border border-white/50">
        <div className="text-center font-extrabold text-2xl text-blue-900 tracking-widest uppercase mb-6">
          Register
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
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
            required
            className={inputClasses}
            type="text"
            name="photoURL"
            placeholder="Photo URL"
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
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:text-gray-200"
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
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:text-gray-200"
            >
              {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>

          <button
            type="submit"
            className="w-full bg-teal-600 hover:bg-teal-700 text-white rounded-full font-bold py-2 px-8 shadow-xl transition-transform duration-200 hover:scale-[1.05] active:scale-[0.95]"
          >
            Submit
          </button>

          <p className="text-center text-black mt-4">
            Already have an account?{" "}
            <Link to="/login" className="text-red-800 font-bold ml-1">
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Register;
