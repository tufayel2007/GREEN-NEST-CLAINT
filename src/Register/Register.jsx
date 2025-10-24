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
  const [passwordErrors, setPasswordErrors] = React.useState([]);
  const [showPassword, setShowPassword] = React.useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = React.useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Validate password whenever it changes
    if (name === "password") {
      const errors = validatePassword(value);
      setPasswordErrors(errors);
    }
  };

  /**
   * Validates the password against several requirements.
   * @param {string} password - The password string to validate.
   * @returns {string[]} An array of strings describing unmet requirements.
   */
  const validatePassword = (password) => {
    const errors = [];

    // 1. Minimum 6 characters
    if (password.length < 6) {
      errors.push("Minimum 6 characters required.");
    }
    // 2. At least one uppercase letter (Capital Letter)
    if (!/[A-Z]/.test(password)) {
      errors.push("At least one uppercase letter required.");
    }
    // 3. At least one lowercase letter (Small Letter)
    if (!/[a-z]/.test(password)) {
      errors.push("At least one lowercase letter required.");
    }
    // 4. At least one number
    if (!/[0-9]/.test(password)) {
      errors.push("At least one number required.");
    }
    // 5. At least one special character
    if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
      errors.push("At least one special character required.");
    }

    return errors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // 1. Validate Password Requirements
    const validationErrors = validatePassword(formData.password);
    if (validationErrors.length > 0) {
      alert(
        "Password does not meet all requirements. Please check the list below the password field."
      );
      return;
    }

    // 2. Check if passwords match
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    // 3. Check for existing user
    const users = JSON.parse(localStorage.getItem("users")) || [];
    if (users.some((user) => user.email === formData.email)) {
      alert("Email already registered!");
      return;
    }

    // 4. Registration successful: save user and navigate
    const newUser = {
      fullName: formData.fullName,
      email: formData.email,
      // Store a simple hash/masking of the password for this example,
      // but in a real app, use a proper hashing library (e.g., bcrypt) on the server.
      password: formData.password, // For local storage demo simplicity
      photoURL: formData.photoURL,
    };
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("loggedInUser", JSON.stringify(newUser));

    alert("Registration Successful!");
    navigate("/profile");
  };

  // The CSS classes for input fields
  const inputClasses =
    "w-full bg-white/20 text-white placeholder-white py-3 px-4 rounded-xl border border-white/50 focus:border-white focus:ring-2 focus:ring-white/50 focus:outline-none transition-all duration-300 font-medium tracking-wide shadow-inner shadow-black/10";

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-indigo-800 to-purple-900 relative overflow-hidden">
      <div className="absolute top-10 left-10 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob"></div>
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-2000"></div>

      <div className="relative max-w-sm w-full bg-white/10 backdrop-blur-xl rounded-[30px] p-8 sm:p-10 border border-white/30 shadow-2xl shadow-black/40 z-10">
        <div className="text-center font-extrabold text-3xl text-white tracking-widest uppercase mb-8 drop-shadow-lg">
          Register 🚀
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

          {/* Password Field */}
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

          {/* Password Requirements Feedback */}
          {formData.password.length > 0 && (
            <ul className="text-sm text-red-300 space-y-1 pl-4">
              {passwordErrors.map((error, index) => (
                <li key={index} className="list-disc">
                  {error}
                </li>
              ))}
              {passwordErrors.length === 0 && (
                <li className="text-green-400 font-semibold list-none">
                  Password meets all requirements! ✅
                </li>
              )}
            </ul>
          )}

          {/* Confirm Password Field */}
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

          {/* Password Match Feedback */}
          {formData.confirmPassword.length > 0 &&
            formData.password.length > 0 && (
              <p
                className={`text-sm ${
                  formData.password === formData.confirmPassword
                    ? "text-green-400 font-semibold"
                    : "text-red-300"
                }`}
              >
                {formData.password === formData.confirmPassword
                  ? "Passwords match! 👍"
                  : "Passwords do not match. ❌"}
              </p>
            )}

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-teal-400 to-cyan-500 text-white font-extrabold py-3 rounded-full shadow-2xl shadow-black/30 transition-transform duration-300 hover:scale-[1.02] active:scale-[0.98] mt-6 uppercase tracking-wider disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={
              passwordErrors.length > 0 ||
              formData.password !== formData.confirmPassword
            }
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
