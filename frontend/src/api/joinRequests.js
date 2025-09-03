import client from "./client";

export const sendJoinRequest = async (orgId) => {
  const res = await client.post("/join-requests/", { org_id: orgId });
  return res.data;
};

export const getJoinRequests = async () => {
  const res = await client.get("/join-requests/");
  return res.data;
};

export const approveJoinRequest = async (reqId) => {
  const res = await client.post(`/join-requests/${reqId}/approve`);
  return res.data;
};

export const rejectJoinRequest = async (reqId) => {
  const res = await client.post(`/join-requests/${reqId}/reject`);
  return res.data;
};
