import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { getTodos, createTodo, updateTodo, deleteTodo } from "../../api/todos";
import { 
  Plus, 
  Search, 
  Edit3, 
  Trash2, 
  CheckSquare, 
  Calendar,
  AlertCircle,
  CheckCircle,
  Loader,
  Clock,
  Play,
  CheckCircle2
} from "lucide-react";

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
      // Clear message after 4 seconds
      setTimeout(() => setMessage(""), 4000);
    },
    onError: () => {
      setMessage("Error creating todo");
      // Clear message after 4 seconds
      setTimeout(() => setMessage(""), 4000);
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data, orgId }) => updateTodo(id, data, orgId),
    onSuccess: () => {
      setMessage("Todo updated successfully!");
      queryClient.invalidateQueries({ queryKey: ["todos", orgId] });
      // Clear message after 4 seconds
      setTimeout(() => setMessage(""), 4000);
    },
    onError: () => {
      setMessage("Error updating todo");
      // Clear message after 4 seconds
      setTimeout(() => setMessage(""), 4000);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: ({ id, orgId }) => deleteTodo(id, orgId),
    onSuccess: () => {
      setMessage("Todo deleted successfully!");
      queryClient.invalidateQueries({ queryKey: ["todos", orgId] });
      // Clear message after 4 seconds
      setTimeout(() => setMessage(""), 4000);
    },
    onError: () => {
      setMessage("Error deleting todo");
      // Clear message after 4 seconds
      setTimeout(() => setMessage(""), 4000);
    },
  });

  // ----------------------
  // Handlers
  // ----------------------
  const handleFetchTodos = async () => {
    if (!orgId) {
      setMessage("Enter a valid org ID");
      // Clear message after 4 seconds
      setTimeout(() => setMessage(""), 4000);
      return;
    }
    setLoadingTodos(true);
    try {
      const data = await getTodos(orgId);
      setTodos(data);
      setMessage(`Fetched ${data.length} todos for org ${orgId}`);
      // Clear message after 4 seconds
      setTimeout(() => setMessage(""), 4000);
    } catch (err) {
      setMessage("Error fetching todos");
      // Clear message after 4 seconds
      setTimeout(() => setMessage(""), 4000);
    } finally {
      setLoadingTodos(false);
    }
  };

  const handleCreate = () => {
    if (!orgId) {
      setMessage("Please provide an org ID");
      // Clear message after 4 seconds
      setTimeout(() => setMessage(""), 4000);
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
      // Clear message after 4 seconds
      setTimeout(() => setMessage(""), 4000);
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
      // Clear message after 4 seconds
      setTimeout(() => setMessage(""), 4000);
      return;
    }
    deleteMutation.mutate({ id: deleteTodoId, orgId: deleteOrgId });
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "not started":
        return <Clock size={16} className="text-slate-500" />;
      case "working":
        return <Play size={16} className="text-blue-500" />;
      case "completed":
        return <CheckCircle2 size={16} className="text-emerald-500" />;
      default:
        return <Clock size={16} className="text-slate-500" />;
    }
  };

  const getStatusBadge = (status) => {
    const baseClasses = "text-xs font-semibold px-3 py-1 rounded-full";
    switch (status) {
      case "not started":
        return `${baseClasses} bg-slate-100 text-slate-800`;
      case "working":
        return `${baseClasses} bg-blue-100 text-blue-800`;
      case "completed":
        return `${baseClasses} bg-emerald-100 text-emerald-800`;
      default:
        return `${baseClasses} bg-slate-100 text-slate-800`;
    }
  };

  const isSuccess = message.includes("successfully");
  const isError = message.includes("Error");

  // ----------------------
  // Render
  // ----------------------
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-gradient-to-r from-emerald-500 to-green-600 rounded-2xl shadow-lg">
              <CheckSquare className="text-white" size={28} />
            </div>
            <div>
              <h1 className="text-2xl italic font-bold text-slate-800">Todos Management</h1>
              <p className="text-slate-600 italic">Organize, track, and manage your tasks efficiently</p>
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

        {role === "ADMIN" && (
          <>
            {/* First Row - Create (left half) and Edit/Delete (right half) */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
              {/* Create Todo - Left Half */}
              <div className="bg-white rounded-2xl shadow-lg border border-emerald-100 overflow-hidden">
                <div className="bg-gradient-to-r from-emerald-500 to-green-600 p-4">
                  <div className="flex items-center gap-3 text-white">
                    <Plus size={24} />
                    <h3 className="text-lg font-semibold">Create New Todo</h3>
                  </div>
                </div>
                <div className="p-6 space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Title</label>
                    <input
                      className="w-full p-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200"
                      placeholder="Enter todo title..."
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Description</label>
                    <textarea
                      rows={3}
                      className="w-full p-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200 resize-none"
                      placeholder="Describe the task..."
                      value={content}
                      onChange={(e) => setContent(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Due Date & Time</label>
                    <input
                      type="datetime-local"
                      className="w-full p-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200"
                      value={dueDate}
                      onChange={(e) => setDueDate(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Status</label>
                    <select
                      className="w-full p-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200"
                      value={status}
                      onChange={(e) => setStatus(e.target.value)}
                    >
                      <option value="not started">Not Started</option>
                      <option value="working">Working</option>
                      <option value="completed">Completed</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Assigned To (User ID)</label>
                    <input
                      type="number"
                      className="w-full p-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200"
                      placeholder="User ID (optional)"
                      value={assignedTo ?? ""}
                      onChange={(e) => {
                        const val = e.target.value;
                        setAssignedTo(val ? Number(val) : null);
                      }}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Organization ID</label>
                    <input
                      type="number"
                      className="w-full p-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200"
                      placeholder="Organization ID"
                      value={orgId ?? ""}
                      onChange={(e) => {
                        const val = e.target.value;
                        setOrgId(val ? Number(val) : null);
                      }}
                    />
                  </div>
                  <button
                    onClick={handleCreate}
                    className="w-full bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white font-semibold py-3 px-4 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200"
                  >
                    Create Todo
                  </button>
                </div>
              </div>

              {/* Edit and Delete - Right Half */}
              <div className="space-y-6">
                {/* Edit Todo - Top */}
                <div className="bg-white rounded-2xl shadow-lg border border-emerald-100 overflow-hidden">
                  <div className="bg-gradient-to-r from-amber-500 to-orange-500 p-4">
                    <div className="flex items-center gap-3 text-white">
                      <Edit3 size={24} />
                      <h3 className="text-lg font-semibold">Edit Todo</h3>
                    </div>
                  </div>
                  <div className="p-6 space-y-4">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">Todo ID</label>
                      <input
                        type="number"
                        className="w-full p-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-200"
                        placeholder="Todo ID to edit"
                        value={editTodoId ?? ""}
                        onChange={(e) => setEditTodoId(Number(e.target.value))}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">Organization ID</label>
                      <input
                        type="number"
                        className="w-full p-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-200"
                        placeholder="Organization ID"
                        value={editOrgId ?? ""}
                        onChange={(e) => setEditOrgId(Number(e.target.value))}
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
                      <label className="block text-sm font-semibold text-slate-700 mb-2">New Description</label>
                      <input
                        className="w-full p-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-200"
                        placeholder="New description"
                        value={editData.content}
                        onChange={(e) => setEditData({ ...editData, content: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">New Status</label>
                      <select
                        className="w-full p-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-200"
                        value={editData.status}
                        onChange={(e) => setEditData({ ...editData, status: e.target.value })}
                      >
                        <option value="">Select Status</option>
                        <option value="not started">Not Started</option>
                        <option value="working">Working</option>
                        <option value="completed">Completed</option>
                      </select>
                    </div>
                    <button
                      onClick={handleUpdate}
                      className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-semibold py-3 px-4 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200"
                    >
                      Update Todo
                    </button>
                  </div>
                </div>

                {/* Delete Todo - Bottom */}
                <div className="bg-white rounded-2xl shadow-lg border border-red-100 overflow-hidden">
                  <div className="bg-gradient-to-r from-red-500 to-red-600 p-4">
                    <div className="flex items-center gap-3 text-white">
                      <Trash2 size={24} />
                      <h3 className="text-lg font-semibold">Delete Todo</h3>
                    </div>
                  </div>
                  <div className="p-6 space-y-4">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">Todo ID</label>
                      <input
                        type="number"
                        className="w-full p-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-200"
                        placeholder="Todo ID to delete"
                        value={deleteTodoId ?? ""}
                        onChange={(e) => setDeleteTodoId(Number(e.target.value))}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">Organization ID</label>
                      <input
                        type="number"
                        className="w-full p-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-200"
                        placeholder="Organization ID"
                        value={deleteOrgId ?? ""}
                        onChange={(e) => setDeleteOrgId(Number(e.target.value))}
                      />
                    </div>
                    <button
                      onClick={handleDelete}
                      className="w-full bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-semibold py-3 px-4 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200"
                    >
                      Delete Todo
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {/* Second Row - Fetch Todos */}
        <div className="bg-white rounded-2xl shadow-lg border border-emerald-100 overflow-hidden">
          <div className="bg-gradient-to-r from-emerald-500 to-green-600 p-6">
            <div className="flex items-center gap-3 text-white mb-4">
              <Search size={24} />
              <h3 className="text-xl font-semibold">Fetch Todos</h3>
            </div>
            <div className="flex gap-3">
              <input
                type="number"
                className="flex-1 p-3 border-0 rounded-xl focus:outline-none focus:ring-2 focus:ring-white/50 transition-all duration-200"
                placeholder="Enter Organization ID"
                value={orgId ?? ""}
                onChange={(e) => {
                  const val = e.target.value;
                  setOrgId(val ? Number(val) : null);
                }}
              />
              <button
                onClick={handleFetchTodos}
                className="bg-white text-emerald-600 font-semibold py-3 px-6 rounded-xl hover:bg-emerald-50 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200"
              >
                Get Todos
              </button>
            </div>
          </div>
          
          <div className="p-6">
            {loadingTodos ? (
              <div className="flex items-center justify-center py-12">
                <div className="flex items-center gap-3 text-emerald-600">
                  <Loader className="animate-spin" size={24} />
                  <p className="text-lg font-medium">Loading todos...</p>
                </div>
              </div>
            ) : todos.length === 0 ? (
              <div className="text-center py-12">
                <CheckSquare className="mx-auto text-slate-300 mb-4" size={48} />
                <p className="text-slate-500 text-lg">No todos found</p>
                <p className="text-slate-400">Enter an organization ID to fetch todos</p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center justify-between mb-6">
                  <h4 className="text-lg font-semibold text-slate-800">
                    Found {todos.length} todo{todos.length !== 1 ? 's' : ''}
                  </h4>
                </div>
                <div className="grid gap-4">
                  {todos.map((todo) => (
                    <div key={todo.id} className="bg-gradient-to-r from-emerald-50 to-green-50 rounded-xl border border-emerald-200 p-6 hover:shadow-lg transition-all duration-200">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <CheckSquare size={20} className="text-emerald-600" />
                          <h5 className="text-xl font-bold text-slate-800">
                            {todo.title}
                          </h5>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className={getStatusBadge(todo.status)}>
                            {todo.status.charAt(0).toUpperCase() + todo.status.slice(1)}
                          </span>
                          <span className="bg-emerald-100 text-emerald-800 text-xs font-semibold px-3 py-1 rounded-full">
                            ID: {todo.id}
                          </span>
                        </div>
                      </div>
                      
                      <p className="text-slate-700 mb-4 leading-relaxed">
                        {todo.content}
                      </p>
                      
                      <div className="flex flex-wrap gap-4 text-sm text-slate-600">
                        <div className="flex items-center gap-2">
                          {getStatusIcon(todo.status)}
                          <span className="font-medium">Status:</span>
                          <span className="capitalize">{todo.status}</span>
                        </div>
                        
                        {todo.due_date && (
                          <div className="flex items-center gap-2">
                            <Calendar size={16} className="text-emerald-500" />
                            <span className="font-medium">Due:</span>
                            <span>{new Date(todo.due_date).toLocaleString()}</span>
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