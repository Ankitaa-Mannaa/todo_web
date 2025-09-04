import { Link, Outlet, useNavigate } from "react-router-dom";
import { Home, FileText, CheckSquare, Building2, LogOut } from "lucide-react";
import { useAuth } from "../../hooks/useAuth";
import bgImage from "../../assets/image.png";
import AlwaysOpenCalendar from "../../components/AlwaysOpenCalendar";

export default function LayoutMember() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <div
      className="flex min-h-screen bg-cover bg-center relative"
      style={{ backgroundImage: `url(${bgImage})` }}
    >

      {/* Left Sidebar */}
      <aside className="w-20 bg-white/10 backdrop-blur-md text-white border-r flex flex-col items-center py-6 space-y-6 fixed left-0 top-0 bottom-0 z-10">
        <Link to="/member" className="hover:text-green-600"><Home size={28} /></Link>
        <Link to="/member/notes" className="hover:text-green-600"><FileText size={28} /></Link>
        <Link to="/member/todos" className="hover:text-green-600"><CheckSquare size={28} /></Link>
        <Link to="/member/organizations" className="hover:text-green-600"><Building2 size={28} /></Link>

        {/* push logout to bottom */}
        <div className="flex-1" />
        <button onClick={handleLogout} className="mt-auto hover:text-red-500">
          <LogOut size={28} />
        </button>
      </aside>

      {/* Center Content */}
      <main className="flex-1 ml-20 mr-64 relative z-10 overflow-y-auto">
        <Outlet />
      </main>

      {/* Right Sidebar */}
      <aside className="w-64 bg-white/10 backdrop-blur-md shadow-md border-l fixed right-0 top-0 bottom-0 p-4 flex flex-col z-10">
  <div className="flex-1 overflow-y-auto">
    <h2 className="text-lg font-semibold mb-4 text-white">Calendar</h2>

    <AlwaysOpenCalendar
      onChange={(d) => {
        console.log("Selected date:", d);
      }}
    />
  </div>
</aside>
    </div>
  );
}
