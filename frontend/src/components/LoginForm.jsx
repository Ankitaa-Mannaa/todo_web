import { useState } from "react";
import { useNavigate } from "react-router-dom";   // 👈 import
import { login as loginApi } from "../api/auth";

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
  const navigate = useNavigate();   // 👈 init navigate

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await loginApi(username, password);
      const payload = decodeJwt(res.access_token);

      if (!payload || !payload.role) {
        alert("Could not decode token, login succeeded but role missing.");
        return;
      }

      // save token/role to auth state
      onLogin(res.access_token, payload.role);

      // 👇 redirect to dashboard after login
      navigate("/", { replace: true });
    } catch (err) {
      console.error("Login error:", err);
      alert("Login failed. Check console for details.");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-md rounded p-6 w-96 space-y-4"
      >
        <h2 className="text-2xl font-semibold text-center">Login</h2>
        <input
          className="border rounded w-full p-2"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          className="border rounded w-full p-2"
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
          Login
        </button>
      </form>
    </div>
  );
}
