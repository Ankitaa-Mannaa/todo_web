import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getJoinRequests,
  approveJoinRequest,
  rejectJoinRequest,
} from "../../api/joinRequests";

export default function JoinRequestsPage() {
  const queryClient = useQueryClient();

  const { data: requests, isLoading } = useQuery({
    queryKey: ["join-requests"],
    queryFn: getJoinRequests,
  });

  const approveMutation = useMutation({
    mutationFn: approveJoinRequest,
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["join-requests"] }),
  });

  const rejectMutation = useMutation({
    mutationFn: rejectJoinRequest,
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["join-requests"] }),
  });

  if (isLoading) return <p>Loading...</p>;

  return (
    <div>
      <h1>Join Requests</h1>
      <ul>
        {requests?.map((r) => (
          <li key={r.id}>
            User {r.user_id} → Org {r.org_id} ({r.status})
            {r.status === "PENDING" && (
              <>
                <button onClick={() => approveMutation.mutate(r.id)}>
                  Approve
                </button>
                <button onClick={() => rejectMutation.mutate(r.id)}>
                  Reject
                </button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
