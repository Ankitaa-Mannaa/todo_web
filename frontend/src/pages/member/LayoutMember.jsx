import { Link, Outlet } from "react-router-dom";
import { Home, FileText, CheckSquare, Building2, LogOut } from "lucide-react";
import { useAuth } from "../../hooks/useAuth";

export default function LayoutMember() {
  const { logout } = useAuth();

  return (
    <div className="flex min-h-screen">
      {/* Left Sidebar */}
      <aside className="w-20 bg-slate-700 text-white flex flex-col items-center py-6 space-y-6 fixed left-0 top-0 bottom-0">
        <Link to="/" className="hover:text-green-400"><Home size={28} /></Link>
        <Link to="/member/notes" className="hover:text-green-400"><FileText size={28} /></Link>
        <Link to="/member/todos" className="hover:text-green-400"><CheckSquare size={28} /></Link>
        <Link to="/member/organizations" className="hover:text-green-400"><Building2 size={28} /></Link>
        <button onClick={logout} className="mt-auto hover:text-red-400"><LogOut size={28} /></button>
      </aside>

      {/* Center Content */}
      <main className="flex-1 ml-20 mr-64 p-6 bg-gray-50">
        <Outlet /> {/* renders the actual page */}
      </main>

      {/* Right Sidebar */}
      <aside className="w-64 bg-white shadow-md border-l fixed right-0 top-0 bottom-0 p-4 flex flex-col">
        <div className="flex-1">
          <h2 className="text-lg font-semibold mb-4">Calendar</h2>
          <input type="date" className="border p-2 rounded w-full" />
        </div>
        <div className="mt-auto space-y-2">
          <button className="w-full bg-green-500 text-white py-2 rounded">Previous</button>
          <button className="w-full bg-green-500 text-white py-2 rounded">Next</button>
        </div>
      </aside>
    </div>
  );
}
