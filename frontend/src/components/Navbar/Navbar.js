import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Search, ShoppingBag, User, LogOut, Shield } from "lucide-react";

const Navbar = ({ isAuthenticated, onLogout, user }) => {
  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="sticky top-0 z-50 glass-dark shadow-2xl shadow-purple-500/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-accent-purple to-accent-blue rounded-lg blur-lg opacity-75 group-hover:opacity-100 transition duration-300"></div>
              <div className="relative bg-gradient-to-br from-accent-purple to-accent-blue p-2 rounded-lg">
                <ShoppingBag className="w-6 h-6 text-white" />
              </div>
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-accent-purple via-accent-blue to-accent-pink bg-clip-text text-transparent">
              PopShelf
            </span>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className="relative text-gray-300 hover:text-white font-medium transition-colors duration-200 group"
            >
              ホーム
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-accent-purple to-accent-blue group-hover:w-full transition-all duration-300"></span>
            </Link>

            {isAuthenticated && (
              <Link
                to="/admin"
                className="relative text-gray-300 hover:text-white font-medium transition-colors duration-200 group flex items-center space-x-1"
              >
                <Shield className="w-4 h-4" />
                <span>管理</span>
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-accent-purple to-accent-blue group-hover:w-full transition-all duration-300"></span>
              </Link>
            )}
          </div>

          {/* User Actions */}
          <div className="flex items-center space-x-4">
            {isAuthenticated ? (
              <>
                <div className="hidden sm:flex items-center space-x-2 px-4 py-2 glass rounded-lg">
                  <User className="w-4 h-4 text-accent-purple" />
                  <span className="text-sm font-medium text-gray-200">
                    {user?.email || "User"}
                  </span>
                </div>
                <button
                  onClick={onLogout}
                  className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 rounded-lg font-medium transition-all duration-200 transform hover:scale-105 shadow-lg shadow-red-500/20"
                >
                  <LogOut className="w-4 h-4" />
                  <span className="hidden sm:inline">ログアウト</span>
                </button>
              </>
            ) : (
              <Link
                to="/login"
                className="flex items-center space-x-2 px-6 py-2.5 bg-gradient-to-r from-accent-purple to-accent-blue hover:from-accent-blue hover:to-accent-purple rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg shadow-purple-500/30"
              >
                <User className="w-4 h-4" />
                <span>ログイン</span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
