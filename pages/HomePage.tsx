
import React, { useEffect, useState } from 'react';
import { supabase } from '../services/supabaseService';
import { Product } from '../types';
import ProductCard from '../components/ProductCard';
import Navbar from '../components/Navbar';

const TelegramIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M9.78 18.65l.28-4.23l7.68-6.92c.34-.31-.07-.46-.52-.19L7.74 13.3L3.64 12c-.88-.25-.89-1.39.2-1.61l15.97-5.85c.73-.27 1.36.17 1.15.99L19.4 18c-.14.65-.64.81-1.21.5L14 15.45l-3.89 3.74c-.39.37-.87.18-1.02-.34z"/>
  </svg>
);

const InstagramIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07c1.267.058 2.146.29 2.91.586c.78.304 1.456.712 2.122 1.378c.667.666 1.074 1.342 1.378 2.122c.296.764.528 1.643.586 2.91c.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.058 1.267-.29 2.146-.586 2.91c-.304.78-.712 1.456-1.378 2.122c-.666.667-1.342 1.074-2.122 1.378c-.764.296-1.643.528-2.91.586c-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.267-.058-2.146-.29-2.91-.586c-.78-.304-1.456-.712-2.122-1.378c-.667-.666-1.074-1.342-1.378-2.122c-.296-.764-.528-1.643-.586-2.91c-.058-1.266-.07-1.646-.07-4.85s.012-3.584.07-4.85c.058-1.267.29-2.146.586-2.91c.304-.78.712-1.456 1.378-2.122c.666-.667 1.342-1.074 2.122-1.378c.764-.296 1.643-.528 2.91.586C8.416 2.175 8.796 2.163 12 2.163zm0 1.802c-3.155 0-3.51.01-4.745.068c-1.18.053-1.89.26-2.45.474c-.62.238-1.08.56-1.542 1.022c-.463.463-.785.922-1.023 1.542c-.213.56-.42 1.27-.473 2.45C2.716 8.49 2.705 8.845 2.705 12c0 3.155.01 3.51.068 4.745c.053 1.18.26 1.89.473 2.45c.238.62.56 1.08 1.023 1.542c.462.463.922.785 1.542 1.023c.56.213 1.27.42 2.45.473c1.235.058 1.59.068 4.745.068s3.51-.01 4.745-.068c1.18-.053 1.89-.26 2.45-.473c.62-.238 1.08-.56 1.542-1.023c.463-.462.785-.922 1.023-1.542c.213-.56.42-1.27.473-2.45c.058-1.235.068-1.59.068-4.745s-.01-3.51-.068-4.745c-.053-1.18-.26-1.89-.473-2.45c-.238-.62-.56-1.08-1.023-1.542c-.462-.463-.922-.785-1.542-1.023c-.56-.213-1.27-.42-2.45-.473C15.51 3.975 15.155 3.965 12 3.965zM12 7.037c-2.748 0-4.963 2.215-4.963 4.963s2.215 4.963 4.963 4.963s4.963-2.215 4.963-4.963s-2.215-4.963-4.963-4.963zm0 8.125c-1.74 0-3.162-1.423-3.162-3.162s1.423-3.162 3.162-3.162s3.162 1.423 3.162 3.162s-1.423 3.162-3.162 3.162zm4.908-7.908c-.595 0-1.077.482-1.077 1.077s.482 1.077 1.077 1.077s1.077-.482 1.077-1.077s-.482-1.077-1.077-1.077z"/>
    </svg>
);

const HomePage: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      const { data, error } = await supabase.from("products").select("*");
      if (error) {
        console.error("Error fetching products:", error);
      } else if (data) {
        setProducts(data);
      }
      setLoading(false);
    };
    fetchProducts();
  }, []);

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <Navbar />
      <div className="bg-white">
        <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-24 lg:max-w-7xl lg:px-8">
          <h2 className="text-2xl font-bold tracking-tight text-gray-900">Our Products</h2>
          <p className="mt-2 text-lg text-gray-600">Browse our collection of high-quality items.</p>
          
          <div className="my-8">
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full max-w-lg p-3 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>

          {loading ? (
            <div className="flex justify-center items-center mt-10">
              <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-gray-900"></div>
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
          { !loading && filteredProducts.length === 0 && (
             <p className="text-center text-gray-500 mt-10">No products found.</p>
          )}
        </div>
      </div>
      <footer className="bg-gray-100 border-t border-gray-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <h3 className="text-xl font-bold text-gray-900">TEXNO_COM</h3>
            <p className="mt-2 text-base text-gray-500">Your one-stop shop for the best products.</p>
            <p className="mt-4 text-base text-gray-500">Contact us: <span className="font-medium text-gray-700">+998 90 123 45 67</span></p>
            <div className="mt-6 flex justify-center space-x-6">
              <a href="https://t.me/TEXNO_COM1" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-gray-500">
                <span className="sr-only">Telegram</span>
                <TelegramIcon aria-hidden="true" />
              </a>
              <a href="https://www.instagram.com/texno_com_1" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-gray-500">
                <span className="sr-only">Instagram</span>
                <InstagramIcon aria-hidden="true" />
              </a>
            </div>
            <p className="mt-8 text-center text-xs text-gray-400">
              &copy; {new Date().getFullYear()} TEXNO_COM. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
};

export default HomePage;
