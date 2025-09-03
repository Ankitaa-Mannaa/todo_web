import client from "./client";

export const getOrgs = async () => {
  const res = await client.get("/organizations/");
  return res.data;
};

export const createOrg = async (org) => {
  const res = await client.post("/organizations/", org);
  return res.data;
};
