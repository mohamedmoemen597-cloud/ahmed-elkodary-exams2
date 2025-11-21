
import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';

const Header: React.FC = () => {
  const { student, logout } = useContext(AppContext);

  if (!student) return null;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
       <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-3">
         <div className="flex justify-between items-center bg-white/70 backdrop-blur-lg border border-gray-200/50 shadow-sm rounded-xl px-6 py-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                {student.name.charAt(0)}
              </div>
              <div>
                <h1 className="text-base md:text-lg font-bold text-gray-800">
                  {student.name}
                </h1>
                 <p className="text-xs text-gray-500">مجموعة: {student.group}</p>
              </div>
            </div>
          
            <button
              onClick={logout}
              className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-opacity-50 transition-all text-sm font-semibold flex items-center gap-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
              <span className="hidden sm:inline">خروج</span>
            </button>
          </div>
       </div>
    </header>
  );
};

export default Header;