import { useState } from "react";
import { signup as signupApi } from "../api/auth";

export default function SignupForm() {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    role: "MEMBER",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await signupApi(form);
      alert("Signup successful, please login");
    } catch {
      alert("Signup failed");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white shadow-md rounded p-6 w-96 space-y-3"
    >
      <h2 className="text-xl font-semibold">Signup</h2>
      <input
        className="border rounded w-full p-2"
        name="username"
        placeholder="Username"
        onChange={handleChange}
      />
      <input
        className="border rounded w-full p-2"
        name="email"
        placeholder="Email"
        onChange={handleChange}
      />
      <input
        className="border rounded w-full p-2"
        name="password"
        type="password"
        placeholder="Password"
        onChange={handleChange}
      />
      <select
        name="role"
        onChange={handleChange}
        className="border rounded w-full p-2"
      >
        <option value="ADMIN">Admin</option>
        <option value="MEMBER">Member</option>
      </select>
      <button className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700">
        Signup
      </button>
    </form>
  );
}
