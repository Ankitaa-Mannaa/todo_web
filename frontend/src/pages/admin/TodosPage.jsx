import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { getTodos, createTodo, updateTodo, deleteTodo } from "../../api/todos";

export default function TodosPage({ role }) {
  const queryClient = useQueryClient();

  // ----------------------
  // States
  // ----------------------
  const [orgId, setOrgId] = useState(null);
  const [todos, setTodos] = useState([]);
  const [loadingTodos, setLoadingTodos] = useState(false);
  const [message, setMessage] = useState("");

  // Create form state
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [status, setStatus] = useState("not started");
  const [assignedTo, setAssignedTo] = useState(null);

  // Edit form state
  const [editTodoId, setEditTodoId] = useState(null);
  const [editOrgId, setEditOrgId] = useState(null);
  const [editData, setEditData] = useState({ title: "", content: "", status: "" });

  // Delete form state
  const [deleteTodoId, setDeleteTodoId] = useState(null);
  const [deleteOrgId, setDeleteOrgId] = useState(null);

  // ----------------------
  // Mutations
  // ----------------------
  const createMutation = useMutation({
    mutationFn: createTodo,
    onSuccess: () => {
      setMessage("Todo created successfully!");
      queryClient.invalidateQueries({ queryKey: ["todos", orgId] });
    },
    onError: () => {
      setMessage("Error creating todo");
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data, orgId }) => updateTodo(id, data, orgId),
    onSuccess: () => {
      setMessage("Todo updated successfully!");
      queryClient.invalidateQueries({ queryKey: ["todos", orgId] });
    },
    onError: () => {
      setMessage("Error updating todo");
    },
  });

  const deleteMutation = useMutation({
    mutationFn: ({ id, orgId }) => deleteTodo(id, orgId),
    onSuccess: () => {
      setMessage("Todo deleted successfully!");
      queryClient.invalidateQueries({ queryKey: ["todos", orgId] });
    },
    onError: () => {
      setMessage("Error deleting todo");
    },
  });

  // ----------------------
  // Handlers
  // ----------------------
  const handleFetchTodos = async () => {
    if (!orgId) {
      setMessage("Enter a valid org ID");
      return;
    }
    setLoadingTodos(true);
    try {
      const data = await getTodos(orgId);
      setTodos(data);
      setMessage(`Fetched ${data.length} todos for org ${orgId}`);
    } catch (err) {
      setMessage("Error fetching todos");
    } finally {
      setLoadingTodos(false);
    }
  };

  const handleCreate = () => {
    if (!orgId) {
      setMessage("Please provide an org ID");
      return;
    }
    createMutation.mutate({
      title,
      content,
      due_date: dueDate ? new Date(dueDate).toISOString() : null,
      status,
      assigned_to: assignedTo,
      org_id: orgId,
    });
    setTitle("");
    setContent("");
    setDueDate("");
    setStatus("not started");
    setAssignedTo(null);
  };

  const handleUpdate = () => {
    if (!editTodoId || !editOrgId) {
      setMessage("Please enter both Todo ID and Org ID for editing");
      return;
    }
    updateMutation.mutate({
      id: editTodoId,
      data: editData,
      orgId: editOrgId,
    });
  };

  const handleDelete = () => {
    if (!deleteTodoId || !deleteOrgId) {
      setMessage("Please enter both Todo ID and Org ID for deletion");
      return;
    }
    deleteMutation.mutate({ id: deleteTodoId, orgId: deleteOrgId });
  };

  // ----------------------
  // Render
  // ----------------------
  return (
    <div className="p-4 bg-white shadow rounded space-y-6">
      <h2 className="text-xl font-bold">Todos Management</h2>

      {/* Feedback Message */}
      {message && <p className="text-sm text-blue-600">{message}</p>}

      {/* Create Todo Form */}
      {role === "ADMIN" && (
        <div className="space-y-2 border p-3 rounded">
          <h3 className="font-semibold">Create Todo</h3>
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
            type="datetime-local"
            className="border p-2 w-full"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />
          <select
            className="border p-2 w-full"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="not started">Not Started</option>
            <option value="working">Working</option>
            <option value="completed">Completed</option>
          </select>
          <input
            type="number"
            className="border p-2 w-full"
            placeholder="Assigned To (user ID)"
            value={assignedTo ?? ""}
            onChange={(e) => {
              const val = e.target.value;
              setAssignedTo(val ? Number(val) : null);
            }}
          />
          <input
            type="number"
            className="border p-2 w-full"
            placeholder="Organization ID"
            value={orgId ?? ""}
            onChange={(e) => {
              const val = e.target.value;
              setOrgId(val ? Number(val) : null);
            }}
          />
          <button
            onClick={handleCreate}
            className="bg-green-600 text-white px-3 py-1 rounded"
          >
            Add Todo
          </button>
        </div>
      )}

      {/* Fetch Todos Form */}
      <div className="space-y-2 border p-3 rounded">
        <h3 className="font-semibold">Fetch Todos by Org ID</h3>
        <input
          type="number"
          className="border p-2 w-full"
          placeholder="Organization ID"
          value={orgId ?? ""}
          onChange={(e) => {
            const val = e.target.value;
            setOrgId(val ? Number(val) : null);
          }}
        />
        <button
          onClick={handleFetchTodos}
          className="bg-blue-600 text-white px-3 py-1 rounded"
        >
          Get Todos
        </button>
        {loadingTodos ? (
          <p>Loading todos...</p>
        ) : (
          <ul className="space-y-1">
            {todos.map((t) => (
              <li key={t.id} className="border-b py-1">
                <p><strong>ID:</strong> {t.id}</p>
                <p><strong>Title:</strong> {t.title}</p>
                <p><strong>Content:</strong> {t.content}</p>
                <p><strong>Status:</strong> {t.status}</p>
                <p><strong>Due Date:</strong> {t.due_date ? new Date(t.due_date).toLocaleString() : "No due date"}</p>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Edit Todo Form */}
      {role === "ADMIN" && (
        <div className="space-y-2 border p-3 rounded">
          <h3 className="font-semibold">Edit Todo</h3>
          <input
            type="number"
            className="border p-2 w-full"
            placeholder="Todo ID"
            value={editTodoId ?? ""}
            onChange={(e) => setEditTodoId(Number(e.target.value))}
          />
          <input
            type="number"
            className="border p-2 w-full"
            placeholder="Organization ID"
            value={editOrgId ?? ""}
            onChange={(e) => setEditOrgId(Number(e.target.value))}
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
          <select
            className="border p-2 w-full"
            value={editData.status}
            onChange={(e) => setEditData({ ...editData, status: e.target.value })}
          >
            <option value="">Select Status</option>
            <option value="not started">Not Started</option>
            <option value="working">Working</option>
            <option value="completed">Completed</option>
          </select>
          <button
            onClick={handleUpdate}
            className="bg-yellow-600 text-white px-3 py-1 rounded"
          >
            Update Todo
          </button>
        </div>
      )}

      {/* Delete Todo Form */}
      {role === "ADMIN" && (
        <div className="space-y-2 border p-3 rounded">
          <h3 className="font-semibold">Delete Todo</h3>
          <input
            type="number"
            className="border p-2 w-full"
            placeholder="Todo ID"
            value={deleteTodoId ?? ""}
            onChange={(e) => setDeleteTodoId(Number(e.target.value))}
          />
          <input
            type="number"
            className="border p-2 w-full"
            placeholder="Organization ID"
            value={deleteOrgId ?? ""}
            onChange={(e) => setDeleteOrgId(Number(e.target.value))}
          />
          <button
            onClick={handleDelete}
            className="bg-red-600 text-white px-3 py-1 rounded"
          >
            Delete Todo
          </button>
        </div>
      )}
    </div>
  );
}
