import client from "./client";

// Get all notes for an organization
export const getNotes = async (orgId) => {
  if (!orgId) throw new Error("orgId is required");
  const res = await client.get(`/notes/?org_id=${Number(orgId)}`);
  return res.data;
};

// Create a new note in an organization
export const createNote = async (note) => {
  if (!note.org_id) throw new Error("org_id is required");
  const res = await client.post("/notes/", note);
  return res.data;
};

// Update a note by ID in an organization
export const updateNote = async (id, note, orgId) => {
  if (!orgId) throw new Error("orgId is required");
  const res = await client.put(`/notes/${id}?org_id=${Number(orgId)}`, note);
  return res.data;
};

// Delete a note by ID in an organization
export const deleteNote = async (id, orgId) => {
  if (!orgId) throw new Error("orgId is required");
  await client.delete(`/notes/${id}?org_id=${Number(orgId)}`);
};
