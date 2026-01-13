import React from "react";
import { motion } from "framer-motion";
import { Search, Sparkles } from "lucide-react";

const Hero = ({ searchTerm, setSearchTerm, onSearch, isSearching }) => {
  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      onSearch();
    }
  };

  return (
    <section className="relative py-20 px-4 overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-accent-purple/20 rounded-full blur-[100px] animate-pulse"></div>
        <div
          className="absolute bottom-20 right-10 w-72 h-72 bg-accent-blue/20 rounded-full blur-[100px] animate-pulse"
          style={{ animationDelay: "1s" }}
        ></div>
      </div>

      <div className="relative max-w-4xl mx-auto text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center space-x-2 px-4 py-2 glass rounded-full mb-6"
        >
          <Sparkles className="w-4 h-4 text-accent-purple" />
          <span className="text-sm font-medium text-gray-300">
            プレミアムコレクション 2026
          </span>
        </motion.div>

        {/* Main Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl md:text-7xl font-bold mb-6 leading-tight"
        >
          <span className="bg-gradient-to-r from-white via-gray-100 to-white bg-clip-text text-transparent">
            PopShelfへ
          </span>
          <br />
          <span className="bg-gradient-to-r from-accent-purple via-accent-blue to-accent-pink bg-clip-text text-transparent">
            ようこそ！
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto"
        >
          注目の商品、本、映画、ゲームなどを発見しましょう。
          <br className="hidden sm:block" />
          現代的なショッピング体験を始めましょう
        </motion.p>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="relative max-w-2xl mx-auto"
        >
          <div className="relative glass-dark rounded-2xl p-2 shadow-2xl shadow-purple-500/10 border border-white/10 backdrop-blur-xl">
            <div className="flex items-center space-x-2">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="製品を検索... (例: 本、映画、ゲーム)"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onKeyPress={handleKeyPress}
                  className="w-full pl-12 pr-4 py-4 bg-transparent text-white placeholder-gray-500 focus:outline-none font-medium"
                />
              </div>
              <button
                onClick={onSearch}
                disabled={isSearching}
                className="px-8 py-4 bg-gradient-to-r from-accent-purple to-accent-blue hover:from-accent-blue hover:to-accent-purple rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-purple-500/30 whitespace-nowrap"
              >
                {isSearching ? (
                  <span className="flex items-center space-x-2">
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    <span>検索中...</span>
                  </span>
                ) : (
                  "検索"
                )}
              </button>
            </div>
          </div>

          {/* Popular Searches */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-4 flex flex-wrap items-center justify-center gap-2"
          >
            <span className="text-sm text-gray-500">人気の検索:</span>
            {["小説", "ゲーム", "映画", "ベストセラー"].map((term, index) => (
              <button
                key={index}
                onClick={() => {
                  setSearchTerm(term);
                  onSearch(term);
                }}
                className="px-3 py-1 text-sm bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white rounded-full transition-colors duration-200 border border-white/5"
              >
                {term}
              </button>
            ))}
          </motion.div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 grid grid-cols-3 gap-8 max-w-2xl mx-auto"
        >
          {[
            { label: "商品数", value: "10,000+" },
            { label: "お客様", value: "50,000+" },
            { label: "レビュー", value: "4.9★" },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl font-bold bg-gradient-to-r from-accent-purple to-accent-blue bg-clip-text text-transparent mb-2">
                {stat.value}
              </div>
              <div className="text-sm text-gray-500">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
