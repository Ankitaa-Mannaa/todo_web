import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getJoinRequests,
  approveJoinRequest,
  rejectJoinRequest,
} from "../../api/joinRequests";
import { UserPlus, Users, Building2, Check, X, Clock, CheckCircle, XCircle, AlertTriangle, Loader, User, Filter } from "lucide-react";
import { useState } from "react";

export default function JoinRequestsPage() {
  const queryClient = useQueryClient();
  const [statusFilter, setStatusFilter] = useState("ALL");

  const { data: requests, isLoading } = useQuery({
    queryKey: ["join-requests"],
    queryFn: getJoinRequests,
  });

  const approveMutation = useMutation({
    mutationFn: approveJoinRequest,
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["join-requests"] }),
  });

  const rejectMutation = useMutation({
    mutationFn: rejectJoinRequest,
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["join-requests"] }),
  });

  const filteredRequests = requests?.filter(request => 
    statusFilter === "ALL" || request.status === statusFilter
  ) || [];

  const requestCounts = {
    total: requests?.length || 0,
    pending: requests?.filter(r => r.status === "PENDING").length || 0,
    approved: requests?.filter(r => r.status === "APPROVED").length || 0,
    rejected: requests?.filter(r => r.status === "REJECTED").length || 0
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "PENDING":
        return <Clock size={16} className="text-amber-500" />;
      case "APPROVED":
        return <CheckCircle size={16} className="text-emerald-500" />;
      case "REJECTED":
        return <XCircle size={16} className="text-red-500" />;
      default:
        return <Clock size={16} className="text-slate-500" />;
    }
  };

  const getStatusBadge = (status) => {
    const baseClasses = "text-xs font-semibold px-3 py-1 rounded-full";
    switch (status) {
      case "PENDING":
        return `${baseClasses} bg-amber-100 text-amber-800`;
      case "APPROVED":
        return `${baseClasses} bg-emerald-100 text-emerald-800`;
      case "REJECTED":
        return `${baseClasses} bg-red-100 text-red-800`;
      default:
        return `${baseClasses} bg-slate-100 text-slate-800`;
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50 flex items-center justify-center">
        <div className="flex items-center gap-3 text-emerald-600">
          <Loader className="animate-spin" size={32} />
          <p className="text-xl font-semibold">Loading join requests...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-gradient-to-r from-emerald-500 to-green-600 rounded-2xl shadow-lg">
              <UserPlus className="text-white" size={28} />
            </div>
            <div>
              <h1 className="text-2xl italic font-bold text-slate-800">Join Requests</h1>
              <p className="text-slate-600 italic">Review and manage organization membership requests</p>
            </div>
          </div>

          {approveMutation.isSuccess && (
            <div className="flex items-center gap-3 p-4 rounded-xl border bg-emerald-50 border-emerald-200 text-emerald-800 mb-6">
              <CheckCircle size={20} />
              <p className="font-medium">Join request approved successfully!</p>
            </div>
          )}
          
          {rejectMutation.isSuccess && (
            <div className="flex items-center gap-3 p-4 rounded-xl border bg-orange-50 border-orange-200 text-orange-800 mb-6">
              <XCircle size={20} />
              <p className="font-medium">Join request rejected successfully!</p>
            </div>
          )}

          {(approveMutation.isError || rejectMutation.isError) && (
            <div className="flex items-center gap-3 p-4 rounded-xl border bg-red-50 border-red-200 text-red-800 mb-6">
              <AlertTriangle size={20} />
              <p className="font-medium">Error processing request. Please try again.</p>
            </div>
          )}
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-2xl shadow-lg border border-emerald-100 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 text-sm font-medium">Total Requests</p>
                <p className="text-2xl font-bold text-slate-800">{requestCounts.total}</p>
              </div>
              <div className="p-3 bg-gradient-to-r from-slate-500 to-slate-600 rounded-xl">
                <Users className="text-white" size={24} />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg border border-amber-100 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 text-sm font-medium">Pending</p>
                <p className="text-2xl font-bold text-amber-600">{requestCounts.pending}</p>
              </div>
              <div className="p-3 bg-gradient-to-r from-amber-500 to-amber-600 rounded-xl">
                <Clock className="text-white" size={24} />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg border border-emerald-100 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 text-sm font-medium">Approved</p>
                <p className="text-2xl font-bold text-emerald-600">{requestCounts.approved}</p>
              </div>
              <div className="p-3 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-xl">
                <CheckCircle className="text-white" size={24} />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg border border-red-100 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 text-sm font-medium">Rejected</p>
                <p className="text-2xl font-bold text-red-600">{requestCounts.rejected}</p>
              </div>
              <div className="p-3 bg-gradient-to-r from-red-500 to-red-600 rounded-xl">
                <XCircle className="text-white" size={24} />
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="bg-white rounded-2xl shadow-lg border border-emerald-100 overflow-hidden">
          <div className="bg-gradient-to-r from-emerald-500 to-green-600 p-6">
            <div className="flex items-center justify-between text-white">
              <div className="flex items-center gap-3">
                <UserPlus size={24} />
                <h2 className="text-xl font-semibold">All Join Requests</h2>
                <span className="bg-white/20 text-emerald-100 text-sm font-semibold px-3 py-1 rounded-full">
                  {filteredRequests.length}
                </span>
              </div>
            </div>
            
            {/* Filter Bar */}
            <div className="mt-4 flex items-center gap-3">
              <Filter className="text-white/80" size={20} />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="bg-white/10 border border-white/20 text-white rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all duration-200"
              >
                <option value="ALL" className="text-slate-800">All Requests</option>
                <option value="PENDING" className="text-slate-800">Pending</option>
                <option value="APPROVED" className="text-slate-800">Approved</option>
                <option value="REJECTED" className="text-slate-800">Rejected</option>
              </select>
            </div>
          </div>
          
          <div className="p-6">
            {filteredRequests.length === 0 ? (
              <div className="text-center py-12">
                {statusFilter === "ALL" ? (
                  <>
                    <UserPlus className="mx-auto text-slate-300 mb-4" size={48} />
                    <p className="text-slate-500 text-lg">No join requests yet</p>
                    <p className="text-slate-400">New membership requests will appear here</p>
                  </>
                ) : (
                  <>
                    <Filter className="mx-auto text-slate-300 mb-4" size={48} />
                    <p className="text-slate-500 text-lg">No {statusFilter.toLowerCase()} requests</p>
                    <p className="text-slate-400">Try adjusting your filter</p>
                  </>
                )}
              </div>
            ) : (
              <div className="space-y-4">
                <div className="grid gap-4">
                  {filteredRequests.map((request) => (
                    <div 
                      key={request.id} 
                      className="bg-gradient-to-r from-emerald-50 to-green-50 rounded-xl border border-emerald-200 p-6 hover:shadow-lg transition-all duration-200"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="p-3 bg-gradient-to-r from-emerald-500 to-green-600 rounded-xl shadow-md">
                            <UserPlus className="text-white" size={20} />
                          </div>
                          
                          <div className="space-y-2">
                            <div className="flex items-center gap-4">
                              <div className="flex items-center gap-2">
                                <User size={16} className="text-emerald-600" />
                                <span className="font-semibold text-slate-800">User ID:</span>
                                <span className="text-slate-700 bg-slate-100 px-2 py-1 rounded-lg text-sm font-medium">
                                  {request.user_id}
                                </span>
                              </div>
                              
                              <div className="flex items-center gap-2">
                                <Building2 size={16} className="text-emerald-600" />
                                <span className="font-semibold text-slate-800">Organization ID:</span>
                                <span className="text-slate-700 bg-slate-100 px-2 py-1 rounded-lg text-sm font-medium">
                                  {request.org_id}
                                </span>
                              </div>
                            </div>
                            
                            <div className="flex items-center gap-2">
                              {getStatusIcon(request.status)}
                              <span className="font-semibold text-slate-800">Status:</span>
                              <span className={getStatusBadge(request.status)}>
                                {request.status}
                              </span>
                            </div>
                          </div>
                        </div>
                        
                        {/* Action Buttons */}
                        {request.status === "PENDING" && (
                          <div className="flex items-center gap-3">
                            <button
                              onClick={() => approveMutation.mutate(request.id)}
                              disabled={approveMutation.isPending}
                              className="flex items-center gap-2 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 disabled:from-slate-400 disabled:to-slate-500 text-white font-semibold px-4 py-2 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 disabled:transform-none transition-all duration-200 disabled:cursor-not-allowed"
                            >
                              {approveMutation.isPending ? (
                                <Loader className="animate-spin" size={16} />
                              ) : (
                                <Check size={16} />
                              )}
                              Approve
                            </button>
                            
                            <button
                              onClick={() => rejectMutation.mutate(request.id)}
                              disabled={rejectMutation.isPending}
                              className="flex items-center gap-2 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 disabled:from-slate-400 disabled:to-slate-500 text-white font-semibold px-4 py-2 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 disabled:transform-none transition-all duration-200 disabled:cursor-not-allowed"
                            >
                              {rejectMutation.isPending ? (
                                <Loader className="animate-spin" size={16} />
                              ) : (
                                <X size={16} />
                              )}
                              Reject
                            </button>
                          </div>
                        )}
                        
                        {request.status !== "PENDING" && (
                          <div className="text-slate-500 text-sm font-medium">
                            Request {request.status.toLowerCase()}
                          </div>
                        )}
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
  );
}