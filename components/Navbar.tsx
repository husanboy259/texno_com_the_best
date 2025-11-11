
import React from 'react';
import { Link } from 'react-router-dom';

const TelegramIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M9.78 18.65l.28-4.23l7.68-6.92c.34-.31-.07-.46-.52-.19L7.74 13.3L3.64 12c-.88-.25-.89-1.39.2-1.61l15.97-5.85c.73-.27 1.36.17 1.15.99L19.4 18c-.14.65-.64.81-1.21.5L14 15.45l-3.89 3.74c-.39.37-.87.18-1.02-.34z"/>
  </svg>
);

const InstagramIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07c1.267.058 2.146.29 2.91.586c.78.304 1.456.712 2.122 1.378c.667.666 1.074 1.342 1.378 2.122c.296.764.528 1.643.586 2.91c.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.058 1.267-.29 2.146-.586 2.91c-.304.78-.712 1.456-1.378 2.122c-.666.667-1.342 1.074-2.122 1.378c-.764.296-1.643.528-2.91.586c-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.267-.058-2.146-.29-2.91-.586c-.78-.304-1.456-.712-2.122-1.378c-.667-.666-1.074-1.342-1.378-2.122c-.296-.764-.528-1.643-.586-2.91c-.058-1.266-.07-1.646-.07-4.85s.012-3.584.07-4.85c.058-1.267.29-2.146.586-2.91c.304-.78.712-1.456 1.378-2.122c.666-.667 1.342-1.074 2.122-1.378c.764-.296 1.643-.528 2.91.586C8.416 2.175 8.796 2.163 12 2.163zm0 1.802c-3.155 0-3.51.01-4.745.068c-1.18.053-1.89.26-2.45.474c-.62.238-1.08.56-1.542 1.022c-.463.463-.785.922-1.023 1.542c-.213.56-.42 1.27-.473 2.45C2.716 8.49 2.705 8.845 2.705 12c0 3.155.01 3.51.068 4.745c.053 1.18.26 1.89.473 2.45c.238.62.56 1.08 1.023 1.542c.462.463.922.785 1.542 1.023c.56.213 1.27.42 2.45.473c1.235.058 1.59.068 4.745.068s3.51-.01 4.745-.068c1.18-.053 1.89-.26 2.45-.473c.62-.238 1.08-.56 1.542-1.023c.463-.462.785-.922 1.023-1.542c.213-.56.42-1.27.473-2.45c.058-1.235.068-1.59.068-4.745s-.01-3.51-.068-4.745c-.053-1.18-.26-1.89-.473-2.45c-.238-.62-.56-1.08-1.023-1.542c-.462-.463-.922-.785-1.542-1.023c-.56-.213-1.27-.42-2.45-.473C15.51 3.975 15.155 3.965 12 3.965zM12 7.037c-2.748 0-4.963 2.215-4.963 4.963s2.215 4.963 4.963 4.963s4.963-2.215 4.963-4.963s-2.215-4.963-4.963-4.963zm0 8.125c-1.74 0-3.162-1.423-3.162-3.162s1.423-3.162 3.162-3.162s3.162 1.423 3.162 3.162s-1.423 3.162-3.162 3.162zm4.908-7.908c-.595 0-1.077.482-1.077 1.077s.482 1.077 1.077 1.077s1.077-.482 1.077-1.077s-.482-1.077-1.077-1.077z"/>
    </svg>
);

const Navbar: React.FC = () => {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-10">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" aria-label="Top">
        <div className="flex w-full items-center justify-between border-b border-gray-200 py-4">
          <div className="flex items-center">
            <Link to="/" className="text-xl font-bold text-gray-900">
              <span className="sr-only">TEXNO_COM</span>
              🛍️ TEXNO_COM
            </Link>
          </div>
          <div className="flex items-center space-x-6">
            <span className="hidden sm:inline text-sm font-medium text-gray-500">+998 90 123 45 67</span>
            <a href="https://t.me/TEXNO_COM1" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-gray-900">
                <span className="sr-only">Telegram</span>
                <TelegramIcon aria-hidden="true" />
            </a>
            <a href="https://www.instagram.com/texno_com_1" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-gray-900">
                <span className="sr-only">Instagram</span>
                <InstagramIcon aria-hidden="true" />
            </a>
            <Link to="/admin/login" className="text-sm font-medium text-gray-500 hover:text-gray-900">
              Admin Panel
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
