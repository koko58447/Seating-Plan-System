

import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { IconDashboard, IconEvent, IconChevronDown, IconUsers, IconShieldCheck, IconChair, IconChartBar } from './icons';

interface SidebarProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, setIsOpen }) => {
  const [openSections, setOpenSections] = useState<string[]>(['create-event']);

  const toggleSection = (section: string) => {
    setOpenSections(prev => 
      prev.includes(section) ? prev.filter(s => s !== section) : [...prev, section]
    );
  };
  
  const linkBaseClass = "flex items-center p-3 text-base font-medium rounded-lg transition-colors duration-200";
  const activeLinkClass = "bg-highlight text-white shadow-lg";
  const inactiveLinkClass = "text-gray-300 hover:bg-secondary hover:text-white";

  const subLinkBaseClass = "flex items-center py-2 px-4 text-sm rounded-md w-full text-left transition-colors duration-200";
  const activeSubLinkClass = "text-white font-semibold bg-accent/50";
  const inactiveSubLinkClass = "text-gray-400 hover:bg-accent hover:text-white";

  return (
    <>
      {/* Overlay for mobile */}
      <div 
        className={`fixed inset-0 bg-black bg-opacity-50 z-20 md:hidden transition-opacity ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={() => setIsOpen(false)}
        aria-hidden="true"
      ></div>

      {/* Sidebar */}
      <div className={`
        flex flex-col bg-primary text-dark-text transition-all duration-300 
        fixed h-full z-30 w-64 transform ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        md:relative md:translate-x-0 ${isOpen ? 'md:w-64' : 'md:w-0'} overflow-y-auto no-scrollbar
      `}>
        <div className="flex-shrink-0 w-64">
          <div className="flex items-center justify-center h-20 border-b border-secondary">
            <h1 className="text-2xl font-bold text-white tracking-wider">SEATING PLAN</h1>
          </div>
          <nav className="flex-1 px-4 py-4 space-y-2">
            <NavLink to="/" className={({ isActive }) => `${linkBaseClass} ${isActive ? activeLinkClass : inactiveLinkClass}`}>
              <IconDashboard className="h-6 w-6 mr-3" />
              Dashboard
            </NavLink>
            
            <NavLink to="/set-seating-plan" className={({ isActive }) => `${linkBaseClass} ${isActive ? activeLinkClass : inactiveLinkClass}`}>
              <IconChair className="h-6 w-6 mr-3" />
              Set Seating Plan
            </NavLink>
            
            {/* Create Event Section */}
            <div>
              <button onClick={() => toggleSection('create-event')} className={`${linkBaseClass} w-full justify-between ${inactiveLinkClass}`}>
                <span className="flex items-center">
                  <IconEvent className="h-6 w-6 mr-3" />
                  Create Event
                </span>
                <IconChevronDown className={`h-5 w-5 transition-transform duration-300 ${openSections.includes('create-event') ? 'rotate-180' : ''}`} />
              </button>
              {openSections.includes('create-event') && (
                <div className="mt-2 pl-8 space-y-1">
                  <NavLink to="/create-event/manage-event" className={({ isActive }) => `${subLinkBaseClass} ${isActive ? activeSubLinkClass : inactiveSubLinkClass}`}>Manage Event</NavLink>
                  <NavLink to="/create-event/guest-list" className={({ isActive }) => `${subLinkBaseClass} ${isActive ? activeSubLinkClass : inactiveSubLinkClass}`}>Guest List</NavLink>
                  <NavLink to="/create-event/seat-arrangement" className={({ isActive }) => `${subLinkBaseClass} ${isActive ? activeSubLinkClass : inactiveSubLinkClass}`}>Seat Arrangement</NavLink>
                </div>
              )}
            </div>

            {/* Reports Section */}
            <div>
              <button onClick={() => toggleSection('reports')} className={`${linkBaseClass} w-full justify-between ${inactiveLinkClass}`}>
                <span className="flex items-center">
                  <IconChartBar className="h-6 w-6 mr-3" />
                  Reports
                </span>
                <IconChevronDown className={`h-5 w-5 transition-transform duration-300 ${openSections.includes('reports') ? 'rotate-180' : ''}`} />
              </button>
              {openSections.includes('reports') && (
                <div className="mt-2 pl-8 space-y-1">
                  <NavLink to="/reports/event-report" className={({ isActive }) => `${subLinkBaseClass} ${isActive ? activeSubLinkClass : inactiveSubLinkClass}`}>Event Report</NavLink>
                  <NavLink to="/reports/guestlist-report" className={({ isActive }) => `${subLinkBaseClass} ${isActive ? activeSubLinkClass : inactiveSubLinkClass}`}>Guest list Report</NavLink>
                </div>
              )}
            </div>

            {/* User Management Section */}
            <div>
              <button onClick={() => toggleSection('user-management')} className={`${linkBaseClass} w-full justify-between ${inactiveLinkClass}`}>
                <span className="flex items-center">
                  <IconUsers className="h-6 w-6 mr-3" />
                  User Management
                </span>
                <IconChevronDown className={`h-5 w-5 transition-transform duration-300 ${openSections.includes('user-management') ? 'rotate-180' : ''}`} />
              </button>
              {openSections.includes('user-management') && (
                <div className="mt-2 pl-8 space-y-1">
                  <NavLink to="/user-management/account" className={({ isActive }) => `${subLinkBaseClass} ${isActive ? activeSubLinkClass : inactiveSubLinkClass}`}>Account</NavLink>
                  <NavLink to="/user-management/rank" className={({ isActive }) => `${subLinkBaseClass} ${isActive ? activeSubLinkClass : inactiveSubLinkClass}`}>Rank</NavLink>
                  <NavLink to="/user-management/department" className={({ isActive }) => `${subLinkBaseClass} ${isActive ? activeSubLinkClass : inactiveSubLinkClass}`}>Department</NavLink>
                  <NavLink to="/user-management/category" className={({ isActive }) => `${subLinkBaseClass} ${isActive ? activeSubLinkClass : inactiveSubLinkClass}`}>Category</NavLink>
                </div>
              )}
            </div>
            
            {/* Settings Section */}
             <NavLink to="/settings/security" className={({ isActive }) => `${linkBaseClass} ${isActive ? activeLinkClass : inactiveLinkClass}`}>
              <IconShieldCheck className="h-6 w-6 mr-3" />
              Security
            </NavLink>
          </nav>
        </div>
      </div>
    </>
  );
};

export default Sidebar;