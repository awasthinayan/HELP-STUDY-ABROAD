import create from "zustand";
import API from "../lib/api";

export const useAuthStore = create((set, get) => ({
  token: null,
  user: null,
  setAuth: (user, token) => set({ user, token }),
  logout: () => set({ user: null, token: null })
}));

export const useUserStore = create((set, get) => ({
  users: [],
  total: 0,
  page: 0,
  limit: 10,
  loading: false,
  cache: {}, // cache by "limit-skip-query"
  fetchUsers: async ({ limit = 10, skip = 0, q = "" } = {}) => {
    const key = `${limit}-${skip}-${q}`;
    const cache = get().cache;
    if (cache[key]) {
      set({ users: cache[key].users, total: cache[key].total, page: skip/limit, limit });
      return;
    }
    set({ loading: true });
    try {
      let url = `/users?limit=${limit}&skip=${skip}`;
      if (q) url = `/users/search?q=${encodeURIComponent(q)}`;
      const res = await API.get(url);
      const data = res.data;
      set({ users: data.users || data, total: data.total || (data.users && data.users.length) || 0, page: skip/limit, limit, loading: false });
      set(state => ({ cache: { ...state.cache, [key]: { users: data.users || data, total: data.total || 0 } } }));
    } catch (err) {
      console.error(err);
      set({ loading: false });
    }
  }
}));

export const useProductStore = create((set, get) => ({
  products: [],
  total: 0,
  page: 0,
  limit: 10,
  loading: false,
  categories: [],
  cache: {},
  fetchCategories: async () => {
    try {
      const res = await API.get("/products/categories");
      set({ categories: res.data });
    } catch (err) {
      console.error(err);
    }
  },
  fetchProducts: async ({ limit = 10, skip = 0, q = "", category = "" } = {}) => {
    const key = `${limit}-${skip}-${q}-${category}`;
    const cache = get().cache;
    if (cache[key]) {
      set({ products: cache[key].products, total: cache[key].total, page: skip/limit, limit });
      return;
    }
    set({ loading: true });
    try {
      let url = `/products?limit=${limit}&skip=${skip}`;
      if (q) url = `/products/search?q=${encodeURIComponent(q)}`;
      if (category) url = `/products/category/${encodeURIComponent(category)}?limit=${limit}&skip=${skip}`;
      const res = await API.get(url);
      const data = res.data;
      set({ products: data.products || data || [], total: data.total || (data.products && data.products.length) || 0, page: skip/limit, limit, loading: false });
      set(state => ({ cache: { ...state.cache, [key]: { products: data.products || data, total: data.total || 0 } } }));
    } catch (err) {
      console.error(err);
      set({ loading: false });
    }
  }
}));

