import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useNavigate,
} from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Home from "./pages/Home";
import Admin from "./pages/Admin/Admin";
import Login from "./pages/Login/Login";
import ProductDetail from "./components/ProductDetail/ProductDetail";
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute";
import Navbar from "./components/Navbar/Navbar";

function AppContent() {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900">
      {/* Animated Background Pattern */}
      <div className="fixed inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent-purple rounded-full blur-[128px] animate-pulse"></div>
        <div
          className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent-blue rounded-full blur-[128px] animate-pulse"
          style={{ animationDelay: "1s" }}
        ></div>
        <div
          className="absolute top-1/2 left-1/2 w-96 h-96 bg-accent-pink rounded-full blur-[128px] animate-pulse"
          style={{ animationDelay: "2s" }}
        ></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10">
        <Navbar
          isAuthenticated={isAuthenticated}
          onLogout={handleLogout}
          user={user}
        />

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route
              path="/admin"
              element={
                <ProtectedRoute>
                  <Admin />
                </ProtectedRoute>
              }
            />
            <Route path="/products/:id" element={<ProductDetail />} />
          </Routes>
        </main>

        {/* Footer */}
        <footer className="mt-20 border-t border-white/5 bg-dark-900/50 backdrop-blur-xl">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Brand */}
              <div>
                <h3 className="text-2xl font-bold bg-gradient-to-r from-accent-purple to-accent-blue bg-clip-text text-transparent mb-4">
                  PopShelf
                </h3>
                <p className="text-gray-400 text-sm">
                  あなたの次のお気に入りの本を見つけましょう。プレミアムな読書体験をお届けします。
                </p>
              </div>

              {/* Quick Links */}
              <div>
                <h4 className="text-white font-semibold mb-4">
                  クイックリンク
                </h4>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li>
                    <a
                      href="/"
                      className="hover:text-accent-purple transition-colors"
                    >
                      ホーム
                    </a>
                  </li>
                  <li>
                    <a
                      href="/products"
                      className="hover:text-accent-purple transition-colors"
                    >
                      商品一覧
                    </a>
                  </li>
                  <li>
                    <a
                      href="/about"
                      className="hover:text-accent-purple transition-colors"
                    >
                      会社概要
                    </a>
                  </li>
                  <li>
                    <a
                      href="/contact"
                      className="hover:text-accent-purple transition-colors"
                    >
                      お問い合わせ
                    </a>
                  </li>
                </ul>
              </div>

              {/* Contact */}
              <div>
                <h4 className="text-white font-semibold mb-4">お問い合わせ</h4>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li>Email: info@popshelf.com</li>
                  <li>Tel: +81 3-1234-5678</li>
                  <li>営業時間: 9:00 - 18:00 (平日)</li>
                </ul>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-white/5 text-center text-sm text-gray-500">
              <p>&copy; 2026 PopShelf. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </Router>
  );
}

export default App;
