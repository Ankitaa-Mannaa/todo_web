import { Link } from "react-router-dom";
import { 
  FileText, 
  CheckSquare, 
  Building2, 
  UserPlus, 
  LogOut,
  ArrowRight 
} from "lucide-react";

export default function AdminDashboard({ logout }) {
  const dashboardItems = [
    {
      title: "Notes",
      description: "Manage and organize your notes",
      path: "/notes",
      icon: FileText,
      color: "from-blue-600 to-blue-700",
      hoverColor: "hover:from-blue-700 hover:to-blue-800"
    },
    {
      title: "Todos",
      description: "Track tasks and productivity",
      path: "/todos",
      icon: CheckSquare,
      color: "from-emerald-600 to-emerald-700",
      hoverColor: "hover:from-emerald-700 hover:to-emerald-800"
    },
    {
      title: "Organizations",
      description: "Manage organizational structure",
      path: "/organizations",
      icon: Building2,
      color: "from-purple-600 to-purple-700",
      hoverColor: "hover:from-purple-700 hover:to-purple-800"
    },
    {
      title: "Join Requests",
      description: "Review and manage membership requests",
      path: "/join-requests",
      icon: UserPlus,
      color: "from-orange-600 to-orange-700",
      hoverColor: "hover:from-orange-700 hover:to-orange-800"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-300 to-orange-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-slate-800 mb-2">
              Admin Dashboard
            </h1>
            <p className="text-slate-600 text-lg">
              Welcome back! Manage your business operations from here.
            </p>
          </div>
          <button
            onClick={logout}
            className="flex items-center gap-2 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200"
          >
            <LogOut size={20} />
            Logout
          </button>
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
                <div className={`relative overflow-hidden bg-white rounded-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300 border border-slate-200 hover:border-slate-300`}>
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
                    <div className="absolute -top-4 -right-4 w-24 h-24 bg-white opacity-5 rounded-full"></div>
                    <div className="absolute -bottom-2 -left-2 w-16 h-16 bg-white opacity-5 rounded-full"></div>
                  </div>
                  
                  {/* Content */}
                  <div className="p-6">
                    <p className="text-slate-600 text-base leading-relaxed">
                      {item.description}
                    </p>
                    
                    {/* Action indicator */}
                    <div className="mt-4 flex items-center text-slate-500 group-hover:text-slate-700 transition-colors duration-200">
                      <span className="text-sm font-medium">Access Module</span>
                      <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform duration-200" />
                    </div>
                  </div>
                  
                  {/* Hover effect border */}
                  <div className="absolute inset-0 border-2 border-transparent group-hover:border-slate-200 rounded-2xl transition-colors duration-200"></div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Footer */}
        <div className="mt-12 text-center">
          <p className="text-slate-500 text-sm">
            Admin Dashboard • Secure Business Management Platform
          </p>
        </div>
      </div>
    </div>
  );
}