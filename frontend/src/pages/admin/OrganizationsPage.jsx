import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getOrgs, createOrg } from "../../api/orgs";
import { 
  Building2, 
  Plus, 
  Users,
  Search,
  CheckCircle,
  AlertCircle,
  Loader
} from "lucide-react";

export default function OrganizationsPage() {
  const queryClient = useQueryClient();
  const { data: orgs, isLoading } = useQuery({
    queryKey: ["orgs"],
    queryFn: getOrgs,
  });
  const [name, setName] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  const mutation = useMutation({
    mutationFn: createOrg,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["orgs"] }),
  });

  // Filter organizations based on search term
  const filteredOrgs = orgs?.filter(org => 
    org.name.toLowerCase().includes(searchTerm.toLowerCase())
  ) || [];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50 flex items-center justify-center">
        <div className="flex items-center gap-3 text-emerald-600">
          <Loader className="animate-spin" size={32} />
          <p className="text-xl font-semibold">Loading organizations...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-gradient-to-r from-emerald-500 to-green-600 rounded-2xl shadow-lg">
              <Building2 className="text-white" size={28} />
            </div>
            <div>
              <h1 className="text-2xl italic font-bold text-slate-800">Organizations</h1>
              <p className="text-slate-600 italic">Manage and create organizational structures</p>
            </div>
          </div>

          {/* Success/Error Messages */}
          {mutation.isSuccess && (
            <div className="flex items-center gap-3 p-4 rounded-xl border bg-emerald-50 border-emerald-200 text-emerald-800 mb-6">
              <CheckCircle size={20} />
              <p className="font-medium">Organization created successfully!</p>
            </div>
          )}
          
          {mutation.isError && (
            <div className="flex items-center gap-3 p-4 rounded-xl border bg-red-50 border-red-200 text-red-800 mb-6">
              <AlertCircle size={20} />
              <p className="font-medium">Error creating organization. Please try again.</p>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Create Organization */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg border border-emerald-100 overflow-hidden sticky top-6">
              <div className="bg-gradient-to-r from-emerald-500 to-green-600 p-6">
                <div className="flex items-center gap-3 text-white">
                  <Plus size={24} />
                  <h2 className="text-xl font-semibold">Create Organization</h2>
                </div>
              </div>
              
              <div className="p-6">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    mutation.mutate({ name });
                    setName("");
                  }}
                  className="space-y-4"
                >
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-3">
                      Organization Name
                    </label>
                    <input
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter organization name..."
                      className="w-full p-4 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200 text-slate-800 placeholder-slate-400"
                      required
                    />
                  </div>
                  
                  <button 
                    type="submit"
                    disabled={mutation.isPending || !name.trim()}
                    className="w-full bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 disabled:from-slate-400 disabled:to-slate-500 text-white font-semibold py-4 px-6 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 disabled:transform-none transition-all duration-200 disabled:cursor-not-allowed"
                  >
                    {mutation.isPending ? (
                      <div className="flex items-center justify-center gap-2">
                        <Loader className="animate-spin" size={20} />
                        Creating...
                      </div>
                    ) : (
                      <div className="flex items-center justify-center gap-2">
                        <Plus size={20} />
                        Create Organization
                      </div>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>

          {/* Right Column - Organizations List */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg border border-emerald-100 overflow-hidden">
              <div className="bg-gradient-to-r from-emerald-500 to-green-600 p-6">
                <div className="flex items-center justify-between text-white">
                  <div className="flex items-center gap-3">
                    <Building2 size={24} />
                    <h2 className="text-xl font-semibold">All Organizations</h2>
                    <span className="bg-white/20 text-emerald-100 text-sm font-semibold px-3 py-1 rounded-full">
                      {filteredOrgs.length}
                    </span>
                  </div>
                </div>
                
                {/* Search Bar */}
                <div className="mt-4 relative">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search organizations..."
                    className="w-full pl-12 pr-4 py-3 border-0 rounded-xl focus:outline-none focus:ring-2 focus:ring-white/50 transition-all duration-200 text-slate-800 placeholder-slate-400"
                  />
                </div>
              </div>
              
              <div className="p-6">
                {filteredOrgs.length === 0 ? (
                  <div className="text-center py-12">
                    {searchTerm ? (
                      <>
                        <Search className="mx-auto text-slate-300 mb-4" size={48} />
                        <p className="text-slate-500 text-lg">No organizations found</p>
                        <p className="text-slate-400">Try adjusting your search terms</p>
                      </>
                    ) : (
                      <>
                        <Building2 className="mx-auto text-slate-300 mb-4" size={48} />
                        <p className="text-slate-500 text-lg">No organizations yet</p>
                        <p className="text-slate-400">Create your first organization to get started</p>
                      </>
                    )}
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="grid gap-3">
                      {filteredOrgs.map((org, index) => (
                        <div 
                          key={org.id} 
                          className="group bg-gradient-to-r from-emerald-50 to-green-50 rounded-xl border border-emerald-200 p-5 hover:shadow-lg hover:from-emerald-100 hover:to-green-100 transition-all duration-200 transform hover:-translate-y-0.5"
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                              <div className="p-3 bg-gradient-to-r from-emerald-500 to-green-600 rounded-xl shadow-md group-hover:shadow-lg transition-shadow duration-200">
                                <Building2 className="text-white" size={20} />
                              </div>
                              <div>
                                <h3 className="text-lg font-bold text-slate-800 group-hover:text-emerald-800 transition-colors duration-200">
                                  {org.name}
                                </h3>
                                <p className="text-sm text-slate-600 flex items-center gap-2">
                                  <span className="w-2 h-2 bg-emerald-400 rounded-full"></span>
                                  Organization ID: {org.id}
                                </p>
                              </div>
                            </div>
                            
                            <div className="flex items-center gap-3">
                              <div className="bg-emerald-100 text-emerald-800 text-xs font-semibold px-3 py-1 rounded-full">
                                Active
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Statistics Footer */}
        {orgs && orgs.length > 0 && (
          <div className="mt-8 bg-white rounded-2xl shadow-lg border border-emerald-100 p-6">
            <div className="flex items-center justify-center gap-8 text-center">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-gradient-to-r from-emerald-500 to-green-600 rounded-xl">
                  <Building2 className="text-white" size={24} />
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-800">{orgs.length}</p>
                  <p className="text-slate-600 text-sm">Total Organizations</p>
                </div>
              </div>
              
              <div className="w-px h-12 bg-slate-200"></div>
              
              <div className="flex items-center gap-3">
                <div className="p-3 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl">
                  <Users className="text-white" size={24} />
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-800">{filteredOrgs.length}</p>
                  <p className="text-slate-600 text-sm">Visible Organizations</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}