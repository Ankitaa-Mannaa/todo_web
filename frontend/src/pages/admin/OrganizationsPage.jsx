import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getOrgs, createOrg } from "../../api/orgs";

export default function OrganizationsPage() {
  const queryClient = useQueryClient();
  const { data: orgs, isLoading } = useQuery({
    queryKey: ["orgs"],
    queryFn: getOrgs,
  });
  const [name, setName] = useState("");

  const mutation = useMutation({
    mutationFn: createOrg,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["orgs"] }),
  });

  if (isLoading) return <p>Loading...</p>;

  return (
    <div>
      <h1>Organizations</h1>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          mutation.mutate({ name });
          setName("");
        }}
      >
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Organization Name"
        />
        <button type="submit">Create</button>
      </form>

      <ul>
        {orgs?.map((o) => (
          <li key={o.id}>{o.name}</li>
        ))}
      </ul>
    </div>
  );
}
