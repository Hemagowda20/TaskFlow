import { BrowserRouter, Routes, Route } from "react-router-dom";
import CreateTask from "./pages/CreateTask";
import EditTask from "./pages/EditTask";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Layout from "./components/Layout";
import NotFound from "./pages/NotFound";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Tasks from "./pages/Tasks";
import Profile from "./pages/Profile";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>

          {/* Public Pages */}

          <Route
            path="/"
            element={<Login />}
          />

          <Route
            path="/login"
            element={<Login />}
          />

          <Route
            path="/register"
            element={<Register />}
          />


          {/* Protected Pages */}

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Layout>
                  <Dashboard />
                </Layout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/tasks"
            element={
              <ProtectedRoute>
                <Layout>
                  <Tasks />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
  path="/tasks/create"
  element={
    <ProtectedRoute>
      <Layout>
        <CreateTask />
      </Layout>
    </ProtectedRoute>
  }
/>
<Route
  path="/tasks/edit/:id"
  element={
    <ProtectedRoute>
      <Layout>
        <EditTask />
      </Layout>
    </ProtectedRoute>
  }
/>
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Layout>
                  <Profile />
                </Layout>
              </ProtectedRoute>
            }
          />
        <Route
  path="*"
  element={<NotFound />}
/>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;