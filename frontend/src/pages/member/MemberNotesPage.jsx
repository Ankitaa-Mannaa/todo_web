import { useQuery } from "@tanstack/react-query";
import client from "../../api/client";

const getNotes = async () => {
  const res = await client.get("/notes/");
  return res.data;
};

export default function MemberNotesPage() {
  const { data: notes, isLoading } = useQuery({
    queryKey: ["member-notes"],
    queryFn: getNotes,
  });

  if (isLoading) return <p>Loading...</p>;

  return (
    <div>
      <h1>My Organization Notes</h1>
      <ul>
        {notes?.map((n) => (
          <li key={n.id}>
            <strong>{n.title}</strong>: {n.content}
          </li>
        ))}
      </ul>
    </div>
  );
}
