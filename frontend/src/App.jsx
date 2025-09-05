import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./hooks/useAuth";
import LoginForm from "./components/LoginForm";
import SignupForm from "./components/SignupForm";
import LandingPage from "./pages/LandingPage";

// Layouts
import LayoutAdmin from "./pages/admin/LayoutAdmin";
import LayoutMember from "./pages/member/LayoutMember";

// Admin pages
import AdminDashboard from "./pages/admin/AdminDashboard";
import NotesPage from "./pages/admin/NotesPage";
import TodosPage from "./pages/admin/TodosPage";
import OrganizationsPage from "./pages/admin/OrganizationsPage";
import JoinRequestsPage from "./pages/admin/JoinRequestsPage";

// Member pages
import MemberDashboard from "./pages/member/MemberDashboard"; 
import MemberOrganizationsPage from "./pages/member/MemberOrganizationsPage";
import MemberNotesPage from "./pages/member/MemberNotesPage";
import MemberTodosPage from "./pages/member/MemberTodosPage";

function App() {
  const { token, role, login, logout } = useAuth();

  return (
    <Router>
      <Routes>
        {/* Auth */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginForm onLogin={login} />} />
        <Route path="/signup" element={<SignupForm />} />

        {/* Protected routes */}
        {token ? (
          <>
            {/* Admin Layout */}
            {role === "ADMIN" && (
              <Route element={<LayoutAdmin />}>
                <Route path="/admin" element={<AdminDashboard logout={logout} />} />
                <Route path="/admin/notes" element={<NotesPage role={role} />} />
                <Route path="/admin/todos" element={<TodosPage role={role} />} />
                <Route path="/admin/organizations" element={<OrganizationsPage />} />
                <Route path="/admin/join-requests" element={<JoinRequestsPage />} />
              </Route>
            )}

            {/* Member Layout */}
            {role === "MEMBER" && (
              <Route element={<LayoutMember />}>
                <Route path="/member" element={<MemberDashboard logout={logout} />} />
                <Route path="/member/organizations" element={<MemberOrganizationsPage />} />
                <Route path="/member/notes" element={<MemberNotesPage />} />
                <Route path="/member/todos" element={<MemberTodosPage />} />
              </Route>
            )}
          </>
        ) : (
          // Not logged in → always go to /login
          <Route path="*" element={<Navigate to="/login" replace />} />
        )}
      </Routes>
    </Router>
  );
}

export default App;
