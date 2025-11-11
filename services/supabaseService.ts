// This is a mocked Supabase client to simulate a backend without a real database.
// It uses localStorage to persist data.

import { Product, Session, User } from '../types';

const initialProducts: Product[] = [
  { id: 1, name: 'Minimalist Wrist Watch', price: 109.95, description: 'Sleek and stylish watch for any occasion.', image_url: 'https://picsum.photos/seed/watch/400/400', created_at: new Date().toISOString() },
  { id: 2, name: 'Modern Leather Backpack', price: 22.3, description: 'Durable and spacious backpack for daily use.', image_url: 'https://picsum.photos/seed/backpack/400/400', created_at: new Date().toISOString() },
  { id: 3, name: 'Slim Fit Cotton T-Shirt', price: 55.99, description: 'Comfortable and breathable t-shirt.', image_url: 'https://picsum.photos/seed/tshirt/400/400', created_at: new Date().toISOString() },
  { id: 4, name: 'Urban Casual Jacket', price: 15.99, description: 'A perfect jacket for city life and adventures.', image_url: 'https://picsum.photos/seed/jacket/400/400', created_at: new Date().toISOString() },
  { id: 5, name: 'Silver Dragon Bracelet', price: 695, description: 'Elegant bracelet with intricate dragon design.', image_url: 'https://picsum.photos/seed/bracelet/400/400', created_at: new Date().toISOString() },
  { id: 6, name: 'Gold Plated Earrings', price: 168, description: 'Shine bright with these stunning earrings.', image_url: 'https://picsum.photos/seed/earrings/400/400', created_at: new Date().toISOString() },
];

const LOCAL_STORAGE_KEYS = {
  PRODUCTS: 'supabase-mock-products',
  ADMIN: 'supabase-mock-admin',
  SESSION: 'supabase-mock-session',
};

// --- Initialize Data ---
const getInitialAdmin = (): { user: User, pass: string } => ({
  user: { id: 'admin-user-1', email: 'admin@example.com', name: 'Admin User' },
  pass: 'password123',
});

if (!localStorage.getItem(LOCAL_STORAGE_KEYS.PRODUCTS)) {
  localStorage.setItem(LOCAL_STORAGE_KEYS.PRODUCTS, JSON.stringify(initialProducts));
}
if (!localStorage.getItem(LOCAL_STORAGE_KEYS.ADMIN)) {
  localStorage.setItem(LOCAL_STORAGE_KEYS.ADMIN, JSON.stringify(getInitialAdmin()));
}

const getProducts = (): Product[] => JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEYS.PRODUCTS) || '[]');
const setProducts = (products: Product[]) => localStorage.setItem(LOCAL_STORAGE_KEYS.PRODUCTS, JSON.stringify(products));

// --- Mock Client ---
class SupabaseClient {
  auth = {
    onAuthStateChange: (callback: (event: string, session: Session | null) => void) => {
      window.addEventListener('storage', () => {
        const session = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEYS.SESSION) || 'null');
        callback('SIGNED_IN', session);
      });
      // A little hack to trigger initial state change
      setTimeout(() => callback('INITIAL_STATE', this.auth.getSessionFromStorage()), 10);
      return { data: { subscription: { unsubscribe: () => {} } } };
    },

    getSessionFromStorage: (): Session | null => {
        const sessionJson = localStorage.getItem(LOCAL_STORAGE_KEYS.SESSION);
        return sessionJson ? JSON.parse(sessionJson) : null;
    },

    getSession: async (): Promise<{ data: { session: Session | null }, error: null }> => {
        return Promise.resolve({ data: { session: this.auth.getSessionFromStorage() }, error: null });
    },

    signInWithPassword: async ({ email, password }: { email: string, password: string }): Promise<{ error: Error | null }> => {
      const adminData = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEYS.ADMIN)!);
      if (email === adminData.user.email && password === adminData.pass) {
        const session: Session = { user: adminData.user };
        localStorage.setItem(LOCAL_STORAGE_KEYS.SESSION, JSON.stringify(session));
        window.dispatchEvent(new Event('storage'));
        return Promise.resolve({ error: null });
      }
      return Promise.resolve({ error: new Error('Invalid login credentials') });
    },

    signOut: async (): Promise<void> => {
      localStorage.removeItem(LOCAL_STORAGE_KEYS.SESSION);
      window.dispatchEvent(new Event('storage'));
      return Promise.resolve();
    },

    updateUser: async (credentials: { email?: string, password?: string, name?: string }): Promise<{ data: { user: User | null }, error: Error | null }> => {
      const session = this.auth.getSessionFromStorage();
      if (!session) {
        return Promise.resolve({ data: { user: null }, error: new Error('Not authenticated') });
      }

      const adminData = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEYS.ADMIN)!);
      if(credentials.email) adminData.user.email = credentials.email;
      if(credentials.password) adminData.pass = credentials.password;
      if(credentials.name) adminData.user.name = credentials.name;

      localStorage.setItem(LOCAL_STORAGE_KEYS.ADMIN, JSON.stringify(adminData));
      
      // update session as well
      const newSession: Session = { user: adminData.user };
      localStorage.setItem(LOCAL_STORAGE_KEYS.SESSION, JSON.stringify(newSession));
      window.dispatchEvent(new Event('storage'));

      return Promise.resolve({ data: { user: adminData.user }, error: null });
    }
  };

  from(tableName: string) {
    return {
      select: async (columns = '*') => {
        if (tableName === 'products') {
          return Promise.resolve({ data: getProducts(), error: null });
        }
        return Promise.resolve({ data: [], error: new Error('Table not found') });
      },
      insert: async (records: Omit<Product, 'id' | 'created_at'>[]) => {
        if (tableName === 'products') {
          const products = getProducts();
          const newProducts = records.map(r => ({
            ...r,
            id: Math.max(0, ...products.map(p => p.id)) + 1,
            created_at: new Date().toISOString(),
          }));
          setProducts([...products, ...newProducts]);
          return Promise.resolve({ data: newProducts, error: null });
        }
        return Promise.resolve({ data: [], error: new Error('Table not found') });
      },
      update: async (record: Partial<Product> & { id: number }) => {
        if (tableName === 'products') {
          const products = getProducts();
          const index = products.findIndex(p => p.id === record.id);
          if (index !== -1) {
            products[index] = { ...products[index], ...record };
            setProducts(products);
            return Promise.resolve({ data: [products[index]], error: null });
          }
          return Promise.resolve({ data: [], error: new Error('Record not found') });
        }
        return Promise.resolve({ data: [], error: new Error('Table not found') });
      },
      // Fix: The delete method should be synchronous to allow for method chaining.
      delete: () => ({
        eq: async (column: string, value: any) => {
          if (tableName === 'products' && column === 'id') {
            let products = getProducts();
            const initialLength = products.length;
            products = products.filter(p => p.id !== value);
            if (products.length < initialLength) {
                setProducts(products);
                return Promise.resolve({ error: null });
            }
            return Promise.resolve({ error: new Error('Record not found') });
          }
          return Promise.resolve({ error: new Error('Invalid delete operation') });
        }
      })
    };
  }
}

export const supabase = new SupabaseClient();