import { useState, useEffect } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { getNotes, createNote, updateNote } from "../../api/notes";
import { 
  Plus, 
  Search, 
  Edit3, 
  FileText, 
  Building2,
  Users,
  AlertCircle,
  CheckCircle,
  Loader
} from "lucide-react";

export default function MemberNotesPage() {
  const queryClient = useQueryClient();

  // State
  const [orgId, setOrgId] = useState(null);
  const [notes, setNotes] = useState([]);
  const [loadingNotes, setLoadingNotes] = useState(false);
  const [message, setMessage] = useState("");

  // Create form
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  // Update form
  const [editNoteId, setEditNoteId] = useState(null);
  const [editData, setEditData] = useState({ title: "", content: "" });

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
    onError: () => setMessage("Error creating note"),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data, orgId }) => updateNote(id, data, orgId),
    onSuccess: () => {
      setMessage("Note updated successfully!");
      queryClient.invalidateQueries({ queryKey: ["notes", orgId] });
    },
    onError: () => setMessage("Error updating note"),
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
    setEditNoteId(null);
    setEditData({ title: "", content: "" });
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
              <h1 className="italic text-2xl font-bold text-slate-800">Organization Notes</h1>
              <p className="text-slate-600 italic">Create, manage, and view your shared notes</p>
            </div>
          </div>

          {/* Message Alert */}
          {message && (
            <div className={`mt-4 flex items-center gap-3 p-4 rounded-xl border ${
              isSuccess ? 'bg-emerald-50 border-emerald-200 text-emerald-800' : 
              isError ? 'bg-red-50 border-red-200 text-red-800' : 
              'bg-blue-50 border-blue-200 text-blue-800'
            }`}>
              {isSuccess ? <CheckCircle size={20} /> : <AlertCircle size={20} />}
              <p className="font-medium">{message}</p>
            </div>
          )}
        </div>

        {/* First Row - Create + Update */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Create Note */}
          <div className="bg-white rounded-2xl shadow-lg border border-emerald-100 overflow-hidden">
            <div className="bg-gradient-to-r from-emerald-500 to-green-600 p-4">
              <div className="flex items-center gap-3 text-white">
                <Plus size={24} />
                <h3 className="text-lg font-semibold">Create Note</h3>
              </div>
            </div>
            <div className="p-6 space-y-4">
              <input
                className="w-full p-3 border rounded-xl"
                placeholder="Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
              <textarea
                rows={3}
                className="w-full p-3 border rounded-xl"
                placeholder="Content"
                value={content}
                onChange={(e) => setContent(e.target.value)}
              />
              <input
                type="number"
                className="w-full p-3 border rounded-xl"
                placeholder="Organization ID"
                value={orgId ?? ""}
                onChange={(e) => setOrgId(e.target.value ? Number(e.target.value) : null)}
              />
              <button
                onClick={handleCreate}
                className="w-full bg-gradient-to-r from-emerald-500 to-green-600 text-white py-3 px-4 rounded-full"
              >
                Create Note
              </button>
            </div>
          </div>

          {/* Update Note */}
          <div className="bg-white rounded-2xl shadow-lg border border-amber-100 overflow-hidden">
            <div className="bg-gradient-to-r from-amber-500 to-orange-500 p-4">
              <div className="flex items-center gap-3 text-white">
                <Edit3 size={24} />
                <h3 className="text-lg font-semibold">Update Note</h3>
              </div>
            </div>
            <div className="p-6 space-y-4">
              <input
                type="number"
                className="w-full p-3 border rounded-xl"
                placeholder="Note ID"
                value={editNoteId ?? ""}
                onChange={(e) => setEditNoteId(Number(e.target.value))}
              />
              <input
                className="w-full p-3 border rounded-xl"
                placeholder="New Title"
                value={editData.title}
                onChange={(e) => setEditData({ ...editData, title: e.target.value })}
              />
              <textarea
                rows={3}
                className="w-full p-3 border rounded-xl"
                placeholder="New Content"
                value={editData.content}
                onChange={(e) => setEditData({ ...editData, content: e.target.value })}
              />
              <button
                onClick={handleUpdate}
                className="w-full bg-gradient-to-r from-amber-500 to-orange-500 text-white py-3 px-4 rounded-full"
              >
                Update Note
              </button>
            </div>
          </div>
        </div>

        {/* Fetch + Notes List */}
        <div className="bg-white rounded-2xl shadow-lg border border-emerald-100 overflow-hidden">
          <div className="bg-gradient-to-r from-emerald-500 to-green-600 p-6">
            <div className="flex items-center gap-3 text-white mb-4">
              <Search size={24} />
              <h3 className="text-xl font-semibold">Fetch Notes</h3>
            </div>
            <div className="flex gap-3">
              <input
                type="number"
                className="flex-1 p-3 rounded-full"
                placeholder="Organization ID"
                value={orgId ?? ""}
                onChange={(e) => setOrgId(e.target.value ? Number(e.target.value) : null)}
              />
              <button
                onClick={handleFetchNotes}
                className="bg-white text-emerald-600 px-6 py-3 rounded-full"
              >
                Get Notes
              </button>
            </div>
          </div>

          <div className="p-6">
            {loadingNotes ? (
              <div className="flex items-center justify-center py-12 text-emerald-600">
                <Loader className="animate-spin mr-2" size={24} />
                Loading notes...
              </div>
            ) : notes.length === 0 ? (
              <div className="text-center py-12">
                <FileText className="mx-auto text-slate-300 mb-4" size={48} />
                <p className="text-slate-500">No notes found</p>
              </div>
            ) : (
              <div className="grid gap-4">
                {notes.map((note) => (
                  <div key={note.id} className="bg-gradient-to-r from-emerald-50 to-green-50 rounded-xl border p-6">
                    <div className="flex items-start justify-between mb-4">
                      <h5 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                        <FileText size={20} className="text-emerald-600" />
                        {note.title}
                      </h5>
                      <span className="bg-emerald-100 text-emerald-800 text-xs font-semibold px-3 py-1 rounded-full">
                        ID: {note.id}
                      </span>
                    </div>
                    <p className="text-slate-700 mb-4">{note.content}</p>
                    <div className="flex flex-wrap gap-4 text-sm text-slate-600">
                      <div className="flex items-center gap-2">
                        <Building2 size={16} className="text-emerald-500" />
                        Org: {note.org_id}
                      </div>
                      <div className="flex items-center gap-2">
                        <Users size={16} className="text-emerald-500" />
                        Created by: {note.created_by}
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
