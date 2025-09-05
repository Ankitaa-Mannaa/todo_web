import { Link } from "react-router-dom";
import { 
  FileText, 
  CheckSquare, 
  Building2, 
  UserPlus, 
  LogOut,
  ArrowRight 
} from "lucide-react";
import bgImage from "../../assets/image.png";

export default function AdminDashboard() {
  const dashboardItems = [
    {
      title: "Notes",
      description: "Manage and organize your notes",
      path: "/admin/notes",
      icon: FileText,
      color: "from-green-500 to-green-600",
      hoverColor: "hover:from-green-700 hover:to-green-800"
    },
    {
      title: "Todos",
      description: "Track tasks and productivity",
      path: "/admin/todos",
      icon: CheckSquare,
      color: "from-emerald-500 to-emerald-600",
      hoverColor: "hover:from-emerald-700 hover:to-emerald-800"
    },
    {
      title: "Organizations",
      description: "Manage organizational structure",
      path: "/admin/organizations",
      icon: Building2,
      color: "from-emerald-500 to-emerald-600",
      hoverColor: "hover:from-emarald-700 hover:to-emarald-800"
    },
    {
      title: "Join Requests",
      description: "Review and manage membership requests",
      path: "/admin/join-requests",
      icon: UserPlus,
      color: "from-green-500 to-green-600",
      hoverColor: "hover:from-green-700 hover:to-green-800"
    }
  ];

  return (
    <div className="h-full p-6 bg-cover bg-center bg-no-repeat" 
    style={{ backgroundImage: `url(${bgImage})` }} >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl text-white font-extrabold mb-2">
              Admin Dashboard
            </h1>
            <p className="text-white font-bold italic text-sm">
              Welcome! Manage your business operations from here.
            </p>
          </div>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          {dashboardItems.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <Link
                key={index}
                to={item.path}
                className="group block"
              >
                <div className={`relative overflow-hidden bg-white rounded-3xl shadow-lg hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300 border-2 border-white hover:border-slate-300`}>
                  {/* Gradient Header */}
                  <div className={`bg-gradient-to-r ${item.color} ${item.hoverColor} p-6 text-white relative`}>
                    <div className="flex items-center justify-between">
                      <div>
                        <IconComponent size={32} className="mb-2" />
                        <h2 className="text-2xl font-bold">{item.title}</h2>
                      </div>
                      <ArrowRight 
                        size={24} 
                        className="opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-200" 
                      />
                    </div>
                    
                    {/* Decorative elements */}
                    <div className="absolute -top-4 -right-4 w-24 h-24 bg-white opacity-30 rounded-full"></div>
                    <div className="absolute -bottom-2 -left-2 w-16 h-16 bg-white opacity-30 rounded-full"></div>
                  </div>
                  
                  {/* Content */}
                  <div className="p-6">
                    <p className="text-slate-600 text-base leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  
                  {/* Hover effect border */}
                  <div className="absolute inset-0 border-2 border-transparent group-hover:border-slate-200 rounded-2xl transition-colors duration-200"></div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Footer */}
        <div className="mt-6 text-center">
          <p className="text-gray-100 text-xs">
            Admin Dashboard • Secure Business Management Platform
          </p>
        </div>
      </div>
    </div>
  );
}