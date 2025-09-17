import axios from 'axios';
const BASE = 'https://dummyjson.com';

export const fetchProducts = async({limit=20,skip=0}={})=>{
    const res = await axios.get(`${BASE}/products`,{params: {limit,skip}});

    return res.data;
};

export const fetchProductsById = async (id)=>{
    const res = await axios.get(`${BASE}/products/${id}`);
    return res.data;
};


export const fetchCategories = async () => {
  const res = await axios.get(`${BASE}/products/categories`);
  return res.data; // array of category names
};

export const fetchProductsByCategory = async (category, { limit = 12, skip = 0 } = {}) => {
  const res = await axios.get(`${BASE}/products/category/${encodeURIComponent(category)}`, { params: { limit, skip } });
  return res.data; // { products, total, skip, limit }
};