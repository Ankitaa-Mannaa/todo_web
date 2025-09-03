import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { getNotes, createNote, updateNote, deleteNote } from "../../api/notes";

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

  return (
    <div className="p-4 bg-white shadow rounded space-y-6">
      <h2 className="text-xl font-bold">Notes Management</h2>
      {message && <p className="text-sm text-blue-600">{message}</p>}

      {/* Create Note */}
      {role === "ADMIN" && (
        <div className="border p-3 rounded space-y-2">
          <h3 className="font-semibold">Create Note</h3>
          <input
            className="border p-2 w-full"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <textarea
            className="border p-2 w-full"
            placeholder="Content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
          <input
            type="number"
            className="border p-2 w-full"
            placeholder="Organization ID"
            value={orgId ?? ""}
            onChange={(e) => setOrgId(e.target.value ? Number(e.target.value) : null)}
          />
          <button
            onClick={handleCreate}
            className="bg-green-600 text-white px-3 py-1 rounded"
          >
            Add Note
          </button>
        </div>
      )}

      {/* Fetch Notes */}
      <div className="border p-3 rounded space-y-2">
        <h3 className="font-semibold">Fetch Notes by Org ID</h3>
        <input
          type="number"
          className="border p-2 w-full"
          placeholder="Organization ID"
          value={orgId ?? ""}
          onChange={(e) => setOrgId(e.target.value ? Number(e.target.value) : null)}
        />
        <button
          onClick={handleFetchNotes}
          className="bg-blue-600 text-white px-3 py-1 rounded"
        >
          Get Notes
        </button>
        {loadingNotes ? (
          <p>Loading notes...</p>
        ) : (
          <ul className="space-y-1">
            {notes.map((n) => (
              <li key={n.id} className="border-b py-1">
                <p><strong>ID:</strong> {n.id}</p>
                <p><strong>Title:</strong> {n.title}</p>
                <p><strong>Content:</strong> {n.content}</p>
                <p><strong>Org:</strong> {n.org_id}</p>
                <p><strong>Created By:</strong> {n.created_by}</p>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Edit Note */}
      {role === "ADMIN" && (
        <div className="border p-3 rounded space-y-2">
          <h3 className="font-semibold">Edit Note</h3>
          <input
            type="number"
            className="border p-2 w-full"
            placeholder="Note ID"
            value={editNoteId ?? ""}
            onChange={(e) => setEditNoteId(Number(e.target.value))}
          />
          <input
            className="border p-2 w-full"
            placeholder="New Title"
            value={editData.title}
            onChange={(e) => setEditData({ ...editData, title: e.target.value })}
          />
          <input
            className="border p-2 w-full"
            placeholder="New Content"
            value={editData.content}
            onChange={(e) => setEditData({ ...editData, content: e.target.value })}
          />
          <button
            onClick={handleUpdate}
            className="bg-yellow-600 text-white px-3 py-1 rounded"
          >
            Update Note
          </button>
        </div>
      )}

      {/* Delete Note */}
      {role === "ADMIN" && (
        <div className="border p-3 rounded space-y-2">
          <h3 className="font-semibold">Delete Note</h3>
          <input
            type="number"
            className="border p-2 w-full"
            placeholder="Note ID"
            value={deleteNoteId ?? ""}
            onChange={(e) => setDeleteNoteId(Number(e.target.value))}
          />
          <button
            onClick={handleDelete}
            className="bg-red-600 text-white px-3 py-1 rounded"
          >
            Delete Note
          </button>
        </div>
      )}
    </div>
  );
}
