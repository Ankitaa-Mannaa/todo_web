import { useQuery } from "@tanstack/react-query";
import client from "../../api/client";

const getTodos = async () => {
  const res = await client.get("/todos/");
  return res.data;
};

export default function MemberTodosPage() {
  const { data: todos, isLoading } = useQuery({
    queryKey: ["member-todos"],
    queryFn: getTodos,
  });

  if (isLoading) return <p>Loading...</p>;

  return (
    <div>
      <h1>My Organization Todos</h1>
      <ul>
        {todos?.map((t) => (
          <li key={t.id}>
            {t.task} — {t.status ? "✅ Done" : "❌ Pending"}
          </li>
        ))}
      </ul>
    </div>
  );
}
