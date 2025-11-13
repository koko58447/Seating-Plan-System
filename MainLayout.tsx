

import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import ManageEvent from './components/ManageEvent';
import ManageInformation from './components/ManageInformation';
import Placeholder from './components/Placeholder';
import SeatArrangement from './components/SeatArrangement';
import SeatingChart from './components/SeatingChart';
import Account from './components/Account';
import Rank from './components/Rank';
import Category from './components/Category';
import Department from './components/Department';
import Security from './components/Security';
import GuestList from './components/GuestList';
import GuestForm from './components/GuestForm';
import SetSeatingPlan from './components/SetSeatingPlan';
import EventSeatingConfig from './components/EventSeatingConfig';
import GeneratedSeatingChart from './components/GeneratedSeatingChart';
import TableSeatingArrangement from './components/TableSeatingArrangement';
import EventReport from './components/EventReport';
import GuestListReport from './components/GuestListReport';
import EventAttendanceReport from './components/EventAttendanceReport';

interface MainLayoutProps {
  onLogout: () => void;
}

const MainLayout: React.FC<MainLayoutProps> = ({ onLogout }) => {
  const [isSidebarOpen, setSidebarOpen] = useState(window.innerWidth >= 768);

  return (
    <div className="flex h-screen bg-light text-light-text">
      <Sidebar isOpen={isSidebarOpen} setIsOpen={setSidebarOpen} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header onToggleSidebar={() => setSidebarOpen(!isSidebarOpen)} onLogout={onLogout} />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-light p-4">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            
            {/* Seating Plan Workflow */}
            <Route path="/set-seating-plan" element={<SetSeatingPlan />} />
            <Route path="/set-seating-plan/:eventId/configure" element={<EventSeatingConfig />} />
            <Route path="/set-seating-plan/:eventId/chart" element={<GeneratedSeatingChart />} />
            <Route path="/set-seating-plan/:eventId/table/:tableId" element={<TableSeatingArrangement />} />

            {/* Create Event */}
            <Route path="/create-event/manage-event" element={<ManageEvent />} />
            <Route path="/create-event/guest-list" element={<GuestList />} />
            <Route path="/create-event/guest-list/add" element={<GuestForm />} />
            <Route path="/create-event/guest-list/edit/:guestId" element={<GuestForm />} />
            <Route path="/create-event/seat-arrangement" element={<SeatArrangement />} />
            
            {/* Reports */}
            <Route path="/reports/event-report" element={<EventReport />} />
            <Route path="/reports/event-attendance/:eventId" element={<EventAttendanceReport />} />
            <Route path="/reports/guestlist-report" element={<GuestListReport />} />
            <Route path="/reports/guestlist" element={<GuestListReport />} />

            {/* User Management */}
            <Route path="/user-management/account" element={<Account />} />
            <Route path="/user-management/rank" element={<Rank />} />
            <Route path="/user-management/category" element={<Category />} />
            <Route path="/user-management/department" element={<Department />} />

            {/* Settings */}
            <Route path="/settings/security" element={<Security />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

export default MainLayout;