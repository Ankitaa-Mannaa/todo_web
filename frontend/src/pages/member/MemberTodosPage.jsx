import { useState, useEffect } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { getTodos, updateTodo } from "../../api/todos";
import {
  CheckSquare,
  Search,
  Edit3,
  Calendar,
  Building2,
  AlertCircle,
  CheckCircle,
  Loader,
} from "lucide-react";

export default function MemberTodosPage() {
  const queryClient = useQueryClient();

  // State
  const [orgId, setOrgId] = useState(null);
  const [todos, setTodos] = useState([]);
  const [loadingTodos, setLoadingTodos] = useState(false);
  const [message, setMessage] = useState("");

  // Update form state
  const [editTodoId, setEditTodoId] = useState(null);
  const [editData, setEditData] = useState({
    title: "",
    content: "",
    status: "",
    due_date: "",
  });

  // Auto clear message after 4s (UI nicety; no logic change)
  useEffect(() => {
    if (message) {
      const t = setTimeout(() => setMessage(""), 4000);
      return () => clearTimeout(t);
    }
  }, [message]);

  // Mutations
  const updateMutation = useMutation({
    mutationFn: ({ id, data, orgId }) => updateTodo(id, data, orgId),
    onSuccess: () => {
      setMessage("Todo updated successfully!");
      queryClient.invalidateQueries({ queryKey: ["todos", orgId] });
    },
    onError: () => setMessage("Error updating todo"),
  });

  // Handlers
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
    } catch {
      setMessage("Error fetching todos");
    } finally {
      setLoadingTodos(false);
    }
  };

  const handleUpdate = () => {
    if (!editTodoId || !orgId) {
      setMessage("Please enter Todo ID and Org ID for updating");
      return;
    }
    const payload = {
      ...editData,
      due_date: editData.due_date
        ? new Date(editData.due_date).toISOString()
        : null,
    };
    updateMutation.mutate({ id: editTodoId, data: payload, orgId });
    setEditTodoId(null);
    setEditData({ title: "", content: "", status: "", due_date: "" });
  };

  const isSuccess = message.includes("successfully");
  const isError = message.startsWith("Error");

  // Render
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-gradient-to-r from-emerald-500 to-green-600 rounded-2xl shadow-lg">
              <CheckSquare className="text-white" size={28} />
            </div>
            <div>
              <h1 className="italic text-2xl font-bold text-slate-800">
                My Organization Todos
              </h1>
              <p className="text-slate-600 italic">
                View and update tasks shared with your organization
              </p>
            </div>
          </div>

          {/* Message Alert */}
          {message && (
            <div
              className={`mt-4 flex items-center gap-3 p-4 rounded-xl border ${
                isSuccess
                  ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                  : isError
                  ? "bg-red-50 border-red-200 text-red-800"
                  : "bg-blue-50 border-blue-200 text-blue-800"
              }`}
            >
              {isSuccess ? <CheckCircle size={20} /> : <AlertCircle size={20} />}
              <p className="font-medium">{message}</p>
            </div>
          )}
        </div>

        {/* First Row: Fetch Todos */}
        <div className="bg-white rounded-2xl shadow-lg border border-emerald-100 overflow-hidden mb-6">
          <div className="bg-gradient-to-r from-emerald-500 to-green-600 p-6">
            <div className="flex items-center gap-3 text-white mb-4">
              <Search size={24} />
              <h3 className="text-xl font-semibold">Fetch Todos</h3>
            </div>
            <div className="flex gap-3">
              <div className="relative flex-1">
                <Building2
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-white/80"
                />
                <input
                  type="number"
                  className="w-full pl-12 pr-4 py-3 rounded-full border-0 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all"
                  placeholder="Enter Organization ID"
                  value={orgId ?? ""}
                  onChange={(e) =>
                    setOrgId(e.target.value ? Number(e.target.value) : null)
                  }
                />
              </div>
              <button
                onClick={handleFetchTodos}
                className="bg-white text-emerald-600 font-semibold py-3 px-6 rounded-full hover:bg-emerald-50 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200"
              >
                Get Todos
              </button>
            </div>
          </div>

          <div className="p-6">
            {loadingTodos ? (
              <div className="flex items-center justify-center py-12 text-emerald-600">
                <Loader className="animate-spin mr-2" size={24} />
                Loading todos...
              </div>
            ) : todos.length === 0 ? (
              <div className="text-center py-12">
                <CheckSquare className="mx-auto text-slate-300 mb-4" size={48} />
                <p className="text-slate-500 text-lg">No todos found</p>
                <p className="text-slate-400">
                  Enter an organization ID to fetch todos
                </p>
              </div>
            ) : (
              <div className="grid gap-4">
                {todos.map((t) => (
                  <div
                    key={t.id}
                    className="bg-gradient-to-r from-emerald-50 to-green-50 rounded-xl border border-emerald-200 p-6 hover:shadow-lg transition-all duration-200"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <h5 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                        <CheckSquare size={20} className="text-emerald-600" />
                        {t.title}
                      </h5>
                      <span className="bg-emerald-100 text-emerald-800 text-xs font-semibold px-3 py-1 rounded-full">
                        ID: {t.id}
                      </span>
                    </div>

                    <p className="text-slate-700 mb-3 leading-relaxed">
                      {t.content || "—"}
                    </p>

                    <div className="flex flex-wrap gap-4 text-sm text-slate-600">
                      <div className="flex items-center gap-2">
                        <span className="font-medium">Status:</span>
                        <span className="capitalize">{t.status || "—"}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar size={16} className="text-emerald-500" />
                        <span className="font-medium">Due:</span>
                        <span>
                          {t.due_date
                            ? new Date(t.due_date).toLocaleString()
                            : "No due date"}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Second Row: Update Todo */}
        <div className="bg-white rounded-2xl shadow-lg border border-amber-100 overflow-hidden">
          <div className="bg-gradient-to-r from-amber-500 to-orange-500 p-6">
            <div className="flex items-center gap-3 text-white">
              <Edit3 size={24} />
              <h3 className="text-xl font-semibold">Update Todo</h3>
            </div>
          </div>

          <div className="p-6 space-y-4">
            <input
              type="number"
              className="w-full p-3 border rounded-xl"
              placeholder="Todo ID"
              value={editTodoId ?? ""}
              onChange={(e) => setEditTodoId(Number(e.target.value))}
            />
            <input
              className="w-full p-3 border rounded-xl"
              placeholder="New Title"
              value={editData.title}
              onChange={(e) =>
                setEditData({ ...editData, title: e.target.value })
              }
            />
            <input
              className="w-full p-3 border rounded-xl"
              placeholder="New Content"
              value={editData.content}
              onChange={(e) =>
                setEditData({ ...editData, content: e.target.value })
              }
            />
            <select
              className="w-full p-3 border rounded-xl"
              value={editData.status}
              onChange={(e) =>
                setEditData({ ...editData, status: e.target.value })
              }
            >
              <option value="">Select Status</option>
              <option value="not started">Not Started</option>
              <option value="working">Working</option>
              <option value="completed">Completed</option>
            </select>
            <div className="relative">
              <Calendar
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="datetime-local"
                className="w-full pl-12 pr-4 py-3 border rounded-xl"
                value={editData.due_date}
                onChange={(e) =>
                  setEditData({ ...editData, due_date: e.target.value })
                }
              />
            </div>

            {/* Org ID for update context (kept consistent with your logic) */}
            <input
              type="number"
              className="w-full p-3 border rounded-xl"
              placeholder="Organization ID (required for update)"
              value={orgId ?? ""}
              onChange={(e) =>
                setOrgId(e.target.value ? Number(e.target.value) : null)
              }
            />

            <button
              onClick={handleUpdate}
              className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-semibold py-3 px-4 rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200"
            >
              Update Todo
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
