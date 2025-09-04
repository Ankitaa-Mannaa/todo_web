import { useState, useEffect } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { getNotes, createNote, updateNote, deleteNote } from "../../api/notes";
import { 
  Plus, 
  Search, 
  Edit3, 
  Trash2, 
  FileText, 
  Building2,
  User,
  AlertCircle,
  CheckCircle,
  Loader
} from "lucide-react";

export default function NotesPage({ role }) {
  const queryClient = useQueryClient();

  // State
  const [orgId, setOrgId] = useState(null);
  const [notes, setNotes] = useState([]);
  const [loadingNotes, setLoadingNotes] = useState(false);
  const [message, setMessage] = useState("");

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const [editNoteId, setEditNoteId] = useState(null);
  const [editData, setEditData] = useState({ title: "", content: "" });

  const [deleteNoteId, setDeleteNoteId] = useState(null);

  // Auto clear message after 4s
  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => setMessage(""), 4000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  // Mutations
  const createMutation = useMutation({
    mutationFn: createNote,
    onSuccess: () => {
      setMessage("Note created successfully!");
      queryClient.invalidateQueries({ queryKey: ["notes", orgId] });
    },
    onError: () => setMessage("organization doesn't exist"),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data, orgId }) => updateNote(id, data, orgId),
    onSuccess: () => {
      setMessage("Note updated successfully!");
      queryClient.invalidateQueries({ queryKey: ["notes", orgId] });
    },
    onError: () => setMessage("Error updating note"),
  });

  const deleteMutation = useMutation({
    mutationFn: ({ id, orgId }) => deleteNote(id, orgId),
    onSuccess: () => {
      setMessage("Note deleted successfully!");
      queryClient.invalidateQueries({ queryKey: ["notes", orgId] });
    },
    onError: () => setMessage("Error deleting note"),
  });

  // Handlers
  const handleFetchNotes = async () => {
    if (!orgId) {
      setMessage("Enter a valid org ID");
      return;
    }
    setLoadingNotes(true);
    try {
      const data = await getNotes(orgId);
      setNotes(data);
      setMessage(`Fetched ${data.length} notes for org ${orgId}`);
    } catch {
      setMessage("Error fetching notes");
    } finally {
      setLoadingNotes(false);
    }
  };

  const handleCreate = () => {
    if (!orgId) {
      setMessage("Please provide an org ID");
      return;
    }
    createMutation.mutate({ title, content, org_id: orgId });
    setTitle("");
    setContent("");
  };

  const handleUpdate = () => {
    if (!editNoteId || !orgId) {
      setMessage("Please enter Note ID and Org ID");
      return;
    }
    updateMutation.mutate({ id: editNoteId, data: editData, orgId });
  };

  const handleDelete = () => {
    if (!deleteNoteId || !orgId) {
      setMessage("Please enter Note ID and Org ID");
      return;
    }
    deleteMutation.mutate({ id: deleteNoteId, orgId });
  };

  const isSuccess = message.includes("successfully");
  const isError = message.includes("Error");

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-gradient-to-r from-emerald-500 to-green-600 rounded-2xl shadow-lg">
              <FileText className="text-white" size={28} />
            </div>
            <div>
              <h1 className="italic text-2xl font-bold text-slate-800">Notes Management</h1>
              <p className="text-slate-600 italic">Create, manage, and organize your notes efficiently</p>
            </div>
          </div>
          
          {/* Message Alert */}
          {message && (
            <div className={`flex items-center gap-3 p-4 rounded-xl border ${
              isSuccess ? 'bg-emerald-50 border-emerald-200 text-emerald-800' : 
              isError ? 'bg-red-50 border-red-200 text-red-800' : 
              'bg-blue-50 border-blue-200 text-blue-800'
            }`}>
              {isSuccess ? <CheckCircle size={20} /> : 
               isError ? <AlertCircle size={20} /> : 
               <AlertCircle size={20} />}
              <p className="font-medium">{message}</p>
            </div>
          )}
        </div>

        {/* First Row - Create left, Edit+Delete stacked right */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Create Note (left half) */}
          {role === "ADMIN" && (
            <div className="bg-white rounded-2xl shadow-lg border border-emerald-100 overflow-hidden flex flex-col">
  {/* Header */}
  <div className="bg-gradient-to-r from-emerald-500 to-green-600 p-4">
    <div className="flex items-center gap-3 text-white">
      <Plus size={24} />
      <h3 className="text-lg font-semibold">Create New Note</h3>
    </div>
  </div>

  {/* Body with flex-grow on textarea container */}
  <div className="p-6 flex flex-col flex-grow space-y-4">
    <div>
      <label className="block text-sm font-semibold text-slate-700 mb-2">Title</label>
      <input
        className="w-full p-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200"
        placeholder="Enter note title..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
    </div>
    <div className="flex flex-col flex-grow">
      <label className="block text-sm font-semibold text-slate-700 mb-2">Content</label>
      <textarea
        rows={4}
        className="w-full flex-grow p-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200 resize-none"
        placeholder="Write your note content..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />
    </div>
    <div>
      <label className="block text-sm font-semibold text-slate-700 mb-2">Organization ID</label>
      <input
        type="number"
        className="w-full p-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200"
        placeholder="Organization ID"
        value={orgId ?? ""}
        onChange={(e) => setOrgId(e.target.value ? Number(e.target.value) : null)}
      />
    </div>
  </div>

  {/* Footer button pinned at bottom */}
  <div className="p-6 pt-0 mt-auto">
    <button
      onClick={handleCreate}
      className="w-full bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white font-semibold py-3 px-4 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200"
    >
      Create Note
    </button>
  </div>
</div>
          )}

          {/* Right side - stacked Edit & Delete */}
          <div className="flex flex-col gap-6">
            {/* Edit Note */}
            {role === "ADMIN" && (
              <div className="bg-white rounded-2xl shadow-lg border border-emerald-100 overflow-hidden">
                <div className="bg-gradient-to-r from-amber-500 to-orange-500 p-4">
                  <div className="flex items-center gap-3 text-white">
                    <Edit3 size={24} />
                    <h3 className="text-lg font-semibold">Edit Note</h3>
                  </div>
                </div>
                <div className="p-6 space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Note ID</label>
                    <input
                      type="number"
                      className="w-full p-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-200"
                      placeholder="Note ID to edit"
                      value={editNoteId ?? ""}
                      onChange={(e) => setEditNoteId(Number(e.target.value))}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">New Title</label>
                    <input
                      className="w-full p-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-200"
                      placeholder="New title"
                      value={editData.title}
                      onChange={(e) => setEditData({ ...editData, title: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">New Content</label>
                    <input
                      className="w-full p-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-200"
                      placeholder="New content"
                      value={editData.content}
                      onChange={(e) => setEditData({ ...editData, content: e.target.value })}
                    />
                  </div>
                  <button
                    onClick={handleUpdate}
                    className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-semibold py-3 px-4 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200"
                  >
                    Update Note
                  </button>
                </div>
              </div>
            )}

            {/* Delete Note */}
            {role === "ADMIN" && (
              <div className="bg-white rounded-2xl shadow-lg border border-red-100 overflow-hidden">
                <div className="bg-gradient-to-r from-red-500 to-red-600 p-4">
                  <div className="flex items-center gap-3 text-white">
                    <Trash2 size={24} />
                    <h3 className="text-lg font-semibold">Delete Note</h3>
                  </div>
                </div>
                <div className="p-6 space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Note ID</label>
                    <input
                      type="number"
                      className="w-full p-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-200"
                      placeholder="Note ID to delete"
                      value={deleteNoteId ?? ""}
                      onChange={(e) => setDeleteNoteId(Number(e.target.value))}
                    />
                  </div>
                  <button
                    onClick={handleDelete}
                    className="w-full bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-semibold py-3 px-4 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200"
                  >
                    Delete Note
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Second Row - Fetch Notes */}
        <div className="grid grid-cols-1">
          <div className="bg-white rounded-2xl shadow-lg border border-emerald-100 overflow-hidden">
            <div className="bg-gradient-to-r from-emerald-500 to-green-600 p-6">
              <div className="flex items-center gap-3 text-white mb-4">
                <Search size={24} />
                <h3 className="text-xl font-semibold">Fetch Notes</h3>
              </div>
              <div className="flex gap-3">
                <input
                  type="number"
                  className="flex-1 p-3 border-0 rounded-xl focus:outline-none focus:ring-2 focus:ring-white/50 transition-all duration-200"
                  placeholder="Enter Organization ID"
                  value={orgId ?? ""}
                  onChange={(e) => setOrgId(e.target.value ? Number(e.target.value) : null)}
                />
                <button
                  onClick={handleFetchNotes}
                  className="bg-white text-emerald-600 font-semibold py-3 px-6 rounded-xl hover:bg-emerald-50 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200"
                >
                  Get Notes
                </button>
              </div>
            </div>
            
            <div className="p-6">
              {loadingNotes ? (
                <div className="flex items-center justify-center py-12">
                  <div className="flex items-center gap-3 text-emerald-600">
                    <Loader className="animate-spin" size={24} />
                    <p className="text-lg font-medium">Loading notes...</p>
                  </div>
                </div>
              ) : notes.length === 0 ? (
                <div className="text-center py-12">
                  <FileText className="mx-auto text-slate-300 mb-4" size={48} />
                  <p className="text-slate-500 text-lg">No notes found</p>
                  <p className="text-slate-400">Enter an organization ID to fetch notes</p>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center justify-between mb-6">
                    <h4 className="text-lg font-semibold text-slate-800">
                      Found {notes.length} note{notes.length !== 1 ? 's' : ''}
                    </h4>
                  </div>
                  <div className="grid gap-4">
                    {notes.map((note) => (
                      <div key={note.id} className="bg-gradient-to-r from-emerald-50 to-green-50 rounded-xl border border-emerald-200 p-6 hover:shadow-lg transition-all duration-200">
                        <div className="flex items-start justify-between mb-4">
                          <h5 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                            <FileText size={20} className="text-emerald-600" />
                            {note.title}
                          </h5>
                          <span className="bg-emerald-100 text-emerald-800 text-xs font-semibold px-3 py-1 rounded-full">
                            ID: {note.id}
                          </span>
                        </div>
                        
                        <p className="text-slate-700 mb-4 leading-relaxed">
                          {note.content}
                        </p>
                        
                        <div className="flex flex-wrap gap-4 text-sm text-slate-600">
                          <div className="flex items-center gap-2">
                            <Building2 size={16} className="text-emerald-500" />
                            <span className="font-medium">Org:</span>
                            <span>{note.org_id}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <User size={16} className="text-emerald-500" />
                            <span className="font-medium">Created by:</span>
                            <span>{note.created_by}</span>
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
    </div>
  );
}
