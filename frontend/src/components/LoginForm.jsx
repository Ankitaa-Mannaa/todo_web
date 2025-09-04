import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { login as loginApi } from "../api/auth";
import { Eye, EyeOff } from "lucide-react"; // 👈 for eye icons
import bgImage from "../assets/image.png";

function decodeJwt(token) {
  try {
    const base64Url = token.split(".")[1];
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    const jsonPayload = atob(base64);
    return JSON.parse(jsonPayload);
  } catch (e) {
    console.error("JWT decode error:", e);
    return null;
  }
}

export default function LoginForm({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false); // 👈 state for toggle
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await loginApi(username, password);
      const payload = decodeJwt(res.access_token);

      console.log("Decoded JWT:", payload);

      if (!payload || !payload.role) {
        alert("Could not decode token, login succeeded but role missing.");
        return;
      }

      // save token/role to auth state
      onLogin(res.access_token, payload.role);

      // redirect based on role
      if (payload.role === "ADMIN") {
        navigate("/admin", { replace: true });
      } else if (payload.role === "MEMBER") {
        navigate("/member", { replace: true });
      } else {
        navigate("/", { replace: true });
      }
    } catch (err) {
      console.error("Login error:", err);
      alert("Login failed. Check console for details.");
    }
  };

  return (
    <div
      className="flex items-center justify-center min-h-screen bg-cover bg-center relative"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      {/* Overlay for slight translucent effect */}
      <div className="absolute inset-0 bg-white bg-opacity-20"></div>

      {/* Login form */}
      <form
        onSubmit={handleSubmit}
        className="relative bg-white/10 backdrop-blur-md rounded-xl shadow-lg p-8 w-96 space-y-6 border border-gray-200"
      >
        <h2 className="text-3xl font-bold text-center text-white">
          Welcome Back 👋
        </h2>
        <p className="text-center text-white text-sm">
          Please login to continue
        </p>

        {/* Username */}
        <input
          className="border border-gray-300 rounded-full w-full p-3 focus:ring-2 focus:ring-green-500 outline-none"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        {/* Password with show/hide toggle */}
        <div className="relative">
          <input
            className="border border-gray-300 rounded-full w-full p-3 pr-12 focus:ring-2 focus:ring-green-500 outline-none"
            placeholder="Password"
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button
            type="button"
            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        </div>

        {/* Login button */}
        <button className="w-full bg-green-600 text-white py-3 rounded-full font-semibold hover:bg-green-700 transition duration-200 shadow-md">
          Login
        </button>

        {/* Register link */}
        <p className="text-center text-white text-sm">
          Don’t have an account?{" "}
          <Link
            to="/signup"
            className="text-green-500 hover:text-green-300 font-semibold"
          >
            Sign-up
          </Link>
        </p>
      </form>
    </div>
  );
}
