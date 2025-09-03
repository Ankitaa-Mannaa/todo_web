import client from "./client";

export const login = async (username, password) => {
  const form = new URLSearchParams();
  form.append("username", username);
  form.append("password", password);
  const res = await client.post("/auth/login", form);
  return res.data;
};

export const signup = async (data) => {
  const res = await client.post("/auth/signup", data);
  return res.data;
};