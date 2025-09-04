import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getOrgs } from "../../api/orgs";
import { sendJoinRequest } from "../../api/joinRequests";
import { Building2, Users, UserPlus, Search, CheckCircle, AlertTriangle, Loader, Send, ArrowRight } from "lucide-react";
import { useState, useEffect } from "react";

export default function MemberOrganizationsPage() {
  const queryClient = useQueryClient();
  const [searchTerm, setSearchTerm] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  
  const { data: orgs, isLoading } = useQuery({
    queryKey: ["orgs"],
    queryFn: getOrgs,
  });

  const mutation = useMutation({
    mutationFn: sendJoinRequest,
    onSuccess: () => {
      setSuccessMessage("Join request sent successfully!");
      setErrorMessage("");
      queryClient.invalidateQueries({ queryKey: ["orgs"] });
      // Clear success message after 5 seconds
      setTimeout(() => setSuccessMessage(""), 5000);
    },
    onError: () => {
      setErrorMessage("Failed to send join request. Please try again.");
      setSuccessMessage("");
    }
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
        <div className="">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-gradient-to-r from-emerald-500 to-green-600 rounded-2xl shadow-lg">
              <Building2 className="text-white" size={28} />
            </div>
            <div>
              <h1 className="text-2xl italic font-bold text-slate-800">Organizations</h1>
              <p className="text-slate-600 italic">Discover and join organizations that match your interests</p>
            </div>
          </div>

          {/* Success/Error Messages */}
          {successMessage && (
            <div className="flex items-center gap-3 p-4 rounded-xl border bg-emerald-50 border-emerald-200 text-emerald-800 mb-2">
              <CheckCircle size={20} />
              <p className="font-medium">{successMessage}</p>
            </div>
          )}
          
          {errorMessage && (
            <div className="flex items-center gap-3 p-4 rounded-xl border bg-red-50 border-red-200 text-red-800 mb-2">
              <AlertTriangle size={20} />
              <p className="font-medium">{errorMessage}</p>
            </div>
          )}
        </div>

        {/* Search and Stats Section */}
          <div className="p-6">
            <div className="flex items-center justify-between text-white mb-4">
              <div className="flex items-center gap-6">
                <div className="text-center">
                  <p className="text-2xl text-emerald-600 font-extrabold">{orgs?.length || 0}</p>
                  <p className="text-sm text-emerald-600">Total Available</p>
                </div>
                <div className="w-px h-12 bg-white/20"></div>
                <div className="text-center">
                  <p className="text-2xl text-emerald-600 font-extrabold">{filteredOrgs.length}</p>
                  <p className="text-sm text-emerald-600">Matching Search</p>
                </div>
              </div>
            </div>
            
            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search organizations by name..."
                className="w-full pl-12 pr-4 py-3 border-2 rounded-full focus:outline-none focus:ring-2 focus:ring-green-500 transition-all duration-200 text-green-800 placeholder-slate-400"
              />
            </div>
          </div>
        

        {/* Organizations Grid */}
        <div className="bg-white rounded-2xl shadow-lg border border-emerald-100 overflow-hidden">
          <div className="bg-gradient-to-r from-emerald-500 to-green-600 p-6">
            <div className="flex items-center gap-3 text-white">
              <Users size={24} />
              <h2 className="text-xl font-semibold">Available Organizations</h2>
              <span className="bg-white/20 text-emerald-100 text-sm font-semibold px-3 py-1 rounded-full">
                {filteredOrgs.length}
              </span>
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
                    <p className="text-slate-500 text-lg">No organizations available</p>
                    <p className="text-slate-400">Check back later for new organizations</p>
                  </>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredOrgs.map((org) => (
                  <div 
                    key={org.id} 
                    className="group bg-gradient-to-r from-emerald-50 to-green-50 rounded-xl border border-emerald-200 p-6 hover:shadow-lg hover:from-emerald-100 hover:to-green-100 transition-all duration-300 transform hover:-translate-y-1"
                  >
                    {/* Organization Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="p-3 bg-gradient-to-r from-emerald-500 to-green-600 rounded-xl shadow-md group-hover:shadow-lg transition-shadow duration-200">
                          <Building2 className="text-white" size={20} />
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-slate-800 group-hover:text-emerald-800 transition-colors duration-200">
                            {org.name}
                          </h3>
                          <p className="text-sm text-slate-600">
                            ID: {org.id}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Organization Details */}
                    <div className="mb-4 space-y-2">
                      <div className="flex items-center gap-2 text-sm text-slate-600">
                        <Users size={16} className="text-emerald-500" />
                        <span>Open for new members</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-slate-600">
                        <CheckCircle size={16} className="text-emerald-500" />
                        <span>Active organization</span>
                      </div>
                    </div>

                    {/* Join Request Button */}
                    <button 
                      onClick={() => mutation.mutate(org.id)}
                      disabled={mutation.isPending}
                      className="w-full bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 disabled:from-slate-400 disabled:to-slate-500 text-white font-semibold py-3 px-4 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 disabled:transform-none transition-all duration-200 disabled:cursor-not-allowed group-hover:scale-105"
                    >
                      {mutation.isPending ? (
                        <div className="flex items-center justify-center gap-2">
                          <Loader className="animate-spin" size={18} />
                          Sending Request...
                        </div>
                      ) : (
                        <div className="flex items-center justify-center gap-2">
                          <Send size={18} />
                          Request to Join
                          <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-200" />
                        </div>
                      )}
                    </button>

                    {/* Organization Footer */}
                    <div className="mt-4 pt-4 border-t border-emerald-200">
                      <div className="flex items-center justify-between text-xs text-slate-500">
                        <span className="flex items-center gap-1">
                          <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                          Available
                        </span>
                        <span>Join to collaborate</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}