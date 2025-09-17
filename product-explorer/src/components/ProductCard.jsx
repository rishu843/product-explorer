import React from 'react';
import {motion} from 'framer-motion';

export default function ProductCard({product,onOpen}){
    return(
        <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.03 }}
      className="bg-white rounded-xl shadow-md p-3 cursor-pointer"
      onClick={() => onOpen(product.id)}
    >
      <img src={product.thumbnail || product.images?.[0]} alt={product.title} className="w-full h-40 object-cover rounded" />
      <h3 className="mt-2 font-semibold text-gray-800 truncate">{product.title}</h3>
      <div className="flex justify-between items-center mt-1">
        <span className="font-bold text-green-600">${product.price}</span>
        <span className="text-sm text-gray-500">⭐ {product.rating}</span>
      </div>
    </motion.div>
    );
}