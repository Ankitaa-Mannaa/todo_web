import { Link, Outlet, useNavigate } from "react-router-dom";
import { Home, FileText, CheckSquare, Building2, UserPlus, LogOut } from "lucide-react";
import { useAuth } from "../../hooks/useAuth"; 
import bgImage from "../../assets/image.png";
import AlwaysOpenCalendar from "../../components/AlwaysOpenCalendar";

export default function LayoutAdmin() {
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
  {/* Home */}
  <Link to="/admin" className="relative group">
    <Home size={28} className="hover:text-green-500" />
    <span className="absolute left-12 top-1/2 -translate-y-1/2 
                     whitespace-nowrap bg-white text-black text-xs px-2 py-1 rounded-full 
                     opacity-0 group-hover:opacity-100 transition">
      Home
    </span>
  </Link>

  {/* Notes */}
  <Link to="/notes" className="relative group">
    <FileText size={28} className="hover:text-green-500" />
    <span className="absolute left-12 top-1/2 -translate-y-1/2 
                     whitespace-nowrap bg-white text-black text-xs px-2 py-1 rounded-full 
                     opacity-0 group-hover:opacity-100 transition">
      Notes
    </span>
  </Link>

  {/* Todos */}
  <Link to="/todos" className="relative group">
    <CheckSquare size={28} className="hover:text-green-500" />
    <span className="absolute left-12 top-1/2 -translate-y-1/2 
                     whitespace-nowrap bg-white text-black text-xs px-2 py-1 rounded-full 
                     opacity-0 group-hover:opacity-100 transition">
      Todos
    </span>
  </Link>

  {/* Organizations */}
  <Link to="/organizations" className="relative group">
    <Building2 size={28} className="hover:text-green-500" />
    <span className="absolute left-12 top-1/2 -translate-y-1/2 
                     whitespace-nowrap bg-white text-black text-xs px-2 py-1 rounded-full 
                     opacity-0 group-hover:opacity-100 transition">
      Organizations
    </span>
  </Link>

  {/* Join Requests */}
  <Link to="/join-requests" className="relative group">
    <UserPlus size={28} className="hover:text-green-500" />
    <span className="absolute left-12 top-1/2 -translate-y-1/2 
                     whitespace-nowrap bg-white text-black text-xs px-2 py-1 rounded-full 
                     opacity-0 group-hover:opacity-100 transition">
      Join Requests
    </span>
  </Link>

  {/* Spacer */}
  <div className="flex-1" />

  {/* Logout */}
  <button onClick={handleLogout} className="relative group mt-auto">
    <LogOut size={28} className="hover:text-red-400" />
    <span className="absolute left-12 top-1/2 -translate-y-1/2 
                     whitespace-nowrap bg-white text-black text-xs px-2 py-1 rounded-full 
                     opacity-0 group-hover:opacity-100 transition">
      Logout
    </span>
  </button>
</aside>

      {/* Center Content */}
      <main className="flex-1 ml-20 mr-64 bg-gray-50">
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
