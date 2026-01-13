import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ShoppingCart, Eye, Pencil, Trash2 } from "lucide-react";

const ProductCard = ({ product, onEdit, onDelete, showActions = false }) => {
  const imageUrl = product.cover_photo_url || "/images/logo.png";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ duration: 0.3 }}
      className="group relative glass-dark rounded-2xl overflow-hidden shadow-xl shadow-black/20 hover:shadow-purple-500/20 transition-all duration-300"
    >
      {/* Image Container */}
      <div className="relative aspect-[3/4] overflow-hidden bg-dark-700">
        <img
          src={imageUrl}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = "/images/logo.png";
          }}
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/50 to-transparent opacity-60"></div>

        {/* Quick Actions Overlay */}
        <div className="absolute inset-0 bg-dark-900/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-3">
          <Link
            to={`/products/${product.id}`}
            className="p-3 bg-accent-blue/20 backdrop-blur-sm rounded-full hover:bg-accent-blue/40 transition-colors duration-200 border border-accent-blue/30"
          >
            <Eye className="w-5 h-5 text-accent-blue" />
          </Link>

          {showActions && onEdit && (
            <button
              onClick={() => onEdit(product)}
              className="p-3 bg-accent-purple/20 backdrop-blur-sm rounded-full hover:bg-accent-purple/40 transition-colors duration-200 border border-accent-purple/30"
            >
              <Pencil className="w-5 h-5 text-accent-purple" />
            </button>
          )}

          {showActions && onDelete && (
            <button
              onClick={() => onDelete(product.id)}
              className="p-3 bg-red-500/20 backdrop-blur-sm rounded-full hover:bg-red-500/40 transition-colors duration-200 border border-red-500/30"
            >
              <Trash2 className="w-5 h-5 text-red-400" />
            </button>
          )}
        </div>

        {/* Rating Badge */}
        {product.rating && (
          <div className="absolute top-3 right-3 px-3 py-1 glass rounded-full backdrop-blur-xl">
            <span className="text-yellow-400 font-bold text-sm">
              ★ {product.rating}
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5 space-y-3">
        {/* Genre Tag */}
        {product.genre && (
          <span className="inline-block px-3 py-1 text-xs font-semibold bg-accent-purple/10 text-accent-purple rounded-full border border-accent-purple/20">
            {product.genre}
          </span>
        )}

        {/* Title */}
        <Link to={`/products/${product.id}`}>
          <h3 className="text-lg font-bold text-white group-hover:text-accent-purple transition-colors duration-200 line-clamp-2">
            {product.name}
          </h3>
        </Link>

        {/* Author */}
        {product.author && (
          <p className="text-sm text-gray-400">
            by{" "}
            <span className="text-gray-300 font-medium">{product.author}</span>
          </p>
        )}

        {/* Description */}
        {product.description && (
          <p className="text-sm text-gray-500 line-clamp-2">
            {product.description}
          </p>
        )}

        {/* Footer */}
        <div className="pt-4 flex items-center justify-between border-t border-white/5">
          {/* Price */}
          <div>
            <p className="text-xs text-gray-500 mb-1">価格</p>
            <p className="text-2xl font-bold bg-gradient-to-r from-accent-purple to-accent-blue bg-clip-text text-transparent">
              ¥{product.price ? product.price.toLocaleString() : "0"}
            </p>
          </div>

          {/* Add to Cart Button (optional) */}
          <button className="p-3 bg-gradient-to-r from-accent-purple to-accent-blue rounded-xl hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-200 transform hover:scale-110">
            <ShoppingCart className="w-5 h-5 text-white" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
