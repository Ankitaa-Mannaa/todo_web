import { Link } from "react-router-dom";

export default function MemberDashboard({ logout }) {
  return (
    <div>
      <h1>Member Dashboard</h1>
      <button onClick={logout}>Logout</button>

      <div>
        <h2>Organizations</h2>
        <Link to="/member/organizations">Browse & Join</Link>
      </div>

      <div>
        <h2>Notes</h2>
        <Link to="/member/notes">View Notes</Link>
      </div>

      <div>
        <h2>Todos</h2>
        <Link to="/member/todos">View Todos</Link>
      </div>
    </div>
  );
}
