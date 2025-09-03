import client from "./client";

export const getTodos = async (orgId) => {
  const res = await client.get(`/todos/?org_id=${orgId}`);
  return res.data;
};

export const createTodo = async (todo) => {
  const res = await client.post("/todos/", todo);
  return res.data;
};

export const updateTodo = async (id, todo, orgId) => {
  const res = await client.put(`/todos/${id}?org_id=${orgId}`, todo);
  return res.data;
};

export const deleteTodo = async (id, orgId) => {
  await client.delete(`/todos/${id}?org_id=${orgId}`);
};
