import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getOrgs } from "../../api/orgs";
import { sendJoinRequest } from "../../api/joinRequests";

export default function MemberOrganizationsPage() {
  const queryClient = useQueryClient();
  const { data: orgs, isLoading } = useQuery({
    queryKey: ["orgs"],
    queryFn: getOrgs,
  });

  const mutation = useMutation({
    mutationFn: sendJoinRequest,
    onSuccess: () => {
      alert("Join request sent");
      queryClient.invalidateQueries({ queryKey: ["orgs"] });
    },
  });

  if (isLoading) return <p>Loading...</p>;

  return (
    <div>
      <h1>Organizations</h1>
      <ul>
        {orgs?.map((org) => (
          <li key={org.id}>
            {org.name}{" "}
            <button onClick={() => mutation.mutate(org.id)}>Request to Join</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
