
import React, { useState, useRef, useEffect } from 'react';
import { IconMenu, IconGlobe, IconLogout, IconChevronDown } from './icons';
import ConfirmationModal from './ConfirmationModal';

interface HeaderProps {
  onToggleSidebar: () => void;
  onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ onToggleSidebar, onLogout }) => {
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(event.target as Node)) {
        setIsLangOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogoutClick = () => {
    setIsConfirmOpen(true);
  };

  const confirmLogout = () => {
    setIsConfirmOpen(false);
    onLogout();
  };

  return (
    <>
      <header className="bg-white shadow-md z-10">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <button
                onClick={onToggleSidebar}
                className="text-light-text hover:text-highlight focus:outline-none focus:ring-2 focus:ring-inset focus:ring-highlight"
                aria-label="Toggle sidebar"
              >
                <IconMenu className="h-6 w-6" />
              </button>
              <div className="flex-shrink-0 ml-4">
                <h1 className="text-xl font-bold text-primary hidden sm:block">Seating Plan System</h1>
              </div>
            </div>
            <div className="flex items-center space-x-2 sm:space-x-4">
              <div className="relative" ref={langRef}>
                <button
                  onClick={() => setIsLangOpen(!isLangOpen)}
                  className="flex items-center p-2 rounded-full text-light-text hover:bg-gray-100 hover:text-highlight focus:outline-none"
                  aria-haspopup="true"
                  aria-expanded={isLangOpen}
                >
                  <IconGlobe className="h-6 w-6" />
                  <span className="hidden sm:inline ml-2 text-sm font-medium">English</span>
                  <IconChevronDown className="h-4 w-4 ml-1 hidden sm:inline" />
                </button>
                {isLangOpen && (
                  <div className="absolute right-0 mt-2 w-40 bg-white rounded-md shadow-lg z-20">
                    <a href="#" className="block px-4 py-2 text-sm text-light-text hover:bg-gray-100">English</a>
                    <a href="#" className="block px-4 py-2 text-sm text-light-text hover:bg-gray-100">Myanmar</a>
                  </div>
                )}
              </div>
              <button onClick={handleLogoutClick} className="p-2 rounded-full text-light-text hover:bg-gray-100 hover:text-highlight focus:outline-none" aria-label="Logout">
                <IconLogout className="h-6 w-6" />
              </button>
              <div className="w-10 h-10 rounded-full bg-gray-200">
                <img src="https://picsum.photos/100/100" alt="user avatar" className="w-full h-full object-cover rounded-full" />
              </div>
            </div>
          </div>
        </div>
      </header>
      <ConfirmationModal
        isOpen={isConfirmOpen}
        onClose={() => setIsConfirmOpen(false)}
        onConfirm={confirmLogout}
        title="Confirm Logout"
        message="Are you sure you want to log out of your account?"
      />
    </>
  );
};

export default Header;
