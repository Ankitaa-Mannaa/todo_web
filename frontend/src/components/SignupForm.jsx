import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { signup as signupApi } from "../api/auth";
import { Eye, EyeOff } from "lucide-react"; 
import bgImage from "../assets/image.png";

export default function SignupForm() {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    role: "MEMBER",
  });
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await signupApi(form);
      alert("Signup successful, please login");
      navigate("/login"); 
    } catch {
      alert("Signup failed");
    }
  };

  return (
    <div
      className="flex items-center justify-center min-h-screen bg-cover bg-center relative"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      {/* Overlay for slight translucent effect */}
      <div className="absolute inset-0 bg-white bg-opacity-20"></div>

      <form
        onSubmit={handleSubmit}
        className="relative bg-white/10 backdrop-blur-md rounded-xl shadow-lg p-8 w-96 space-y-6 border border-gray-200"
      >
        <h2 className="text-3xl font-bold text-center text-white">
          Create Account
        </h2>
        <p className="text-center text-white text-sm">
          Join us for free by filling out the form below
        </p>

        <input
          className="border border-gray-300 rounded-full w-full p-3 focus:ring-2 focus:ring-green-500 outline-none"
          name="username"
          placeholder="Username"
          onChange={handleChange}
        />
        <input
          className="border border-gray-300 rounded-full w-full p-3 focus:ring-2 focus:ring-green-500 outline-none"
          name="email"
          type="email"
          placeholder="Email"
          onChange={handleChange}
        />

        {/* Password with show/hide toggle */}
        <div className="relative">
          <input
            className="border border-gray-300 rounded-full w-full p-3 pr-12 focus:ring-2 focus:ring-green-500 outline-none"
            name="password"
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            onChange={handleChange}
          />
          <button
            type="button"
            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        </div>

        {/* Role selection */}
        <select
          name="role"
          value={form.role}   
          onChange={handleChange}
          className="border border-gray-300 rounded-full w-full p-3 focus:ring-2 focus:ring-green-500 outline-none"
        >
          <option value="ADMIN">Admin</option>
          <option value="MEMBER">Member</option>
        </select>

        {/* Signup button */}
        <button className="w-full bg-green-600 text-white py-3 rounded-full font-semibold hover:bg-green-700 transition duration-200 shadow-md">
          Signup
        </button>

        {/* Login redirect */}
        <p className="text-center text-white text-sm">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-green-400 hover:text-green-300 font-semibold"
          >
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}
