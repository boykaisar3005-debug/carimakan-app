import { Routes, Route, Navigate } from "react-router-dom";
import { useUser } from "./context/UserContext";
import Header from "./components/Header";
import BottomNav from "./components/BottomNav";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import FoodDetail from "./pages/FoodDetail";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import Payment from "./pages/Payment";
import OrderHistory from "./pages/OrderHistory";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import Profile from "./pages/Profile";

// Komponen untuk melindungi route yang memerlukan login
function ProtectedRoute({ children }) {
  const { user, loading } = useUser();

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-4xl mb-4">🍴</p>
          <p className="text-brand-dark/60">Memuat...</p>
        </div>
      </main>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

export default function App() {
  const { user } = useUser();

  return (
    <div className="min-h-screen flex flex-col bg-brand-paper selection:bg-brand-chili/10 selection:text-brand-chiliDark">
      <div className="flex-1 pb-20 md:pb-10">
        <Routes>
          {/* Login route */}
          <Route
            path="/login"
            element={user ? <Navigate to="/" replace /> : <Login />}
          />

          {/* Admin Login */}
          <Route
            path="/admin-login"
            element={user && user.role === "admin" ? <Navigate to="/admin" replace /> : <AdminLogin />}
          />

          {/* Admin Dashboard */}
          <Route
            path="/admin"
            element={
              user && user.role === "admin" ? (
                <AdminDashboard />
              ) : (
                <Navigate to="/admin-login" replace />
              )
            }
          />

          {/* Protected routes */}
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <>
                  <Header />
                  <Home />
                </>
              </ProtectedRoute>
            }
          />
          <Route
            path="/detail/:id"
            element={
              <ProtectedRoute>
                <>
                  <Header />
                  <FoodDetail />
                </>
              </ProtectedRoute>
            }
          />
          <Route
            path="/cart"
            element={
              <ProtectedRoute>
                <>
                  <Header />
                  <Cart />
                </>
              </ProtectedRoute>
            }
          />
          <Route
            path="/payment"
            element={
              <ProtectedRoute>
                <>
                  <Header />
                  <Payment />
                </>
              </ProtectedRoute>
            }
          />
          <Route
            path="/orders"
            element={
              <ProtectedRoute>
                <>
                  <Header />
                  <OrderHistory />
                </>
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <>
                  <Header />
                  <Profile />
                </>
              </ProtectedRoute>
            }
          />

          {/* 404 */}
          <Route
            path="*"
            element={
              <>
                {user && <Header />}
                <main className="max-w-2xl mx-auto px-4 py-20 text-center text-brand-dark/60">
                  <p className="text-3xl mb-2">🍽️</p>
                  <p>Halaman tidak ditemukan.</p>
                </main>
              </>
            }
          />
        </Routes>
      </div>

      {user && <Footer />}
      {user && <BottomNav />}
    </div>
  );
}
