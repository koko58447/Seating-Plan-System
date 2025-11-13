

import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { type Event } from '../types';
import { IconSearch, IconChevronLeft, IconChevronRight, IconEvent } from './icons';

const initialEvents: Event[] = [
  { id: '1', name: 'Annual Tech Conference', date: '2024-10-26', location: 'Convention Center', status: 'Upcoming' },
  { id: '2', name: 'Summer Gala Dinner', date: '2024-08-15', location: 'Grand Ballroom', status: 'Upcoming' },
  { id: '3', name: 'Marketing Workshop', date: '2024-05-20', location: 'Online', status: 'Past' },
  { id: '4', name: 'Product Launch Event', date: '2025-01-10', location: 'San Francisco HQ', status: 'Upcoming' },
  { id: '5', name: 'Charity Run 2024', date: '2024-09-05', location: 'City Park', status: 'Upcoming' },
  { id: '6', name: 'Developer Meetup', date: '2024-07-22', location: 'Co-working Space', status: 'Past' },
  { id: '7', name: 'Holiday Party', date: '2023-12-22', location: 'Office Building', status: 'Past' },
  { id: '8', name: 'Team Building Offsite', date: '2024-06-12', location: 'Mountain Resort', status: 'Cancelled' },
  { id: '9', name: 'Quarterly Review', date: '2024-09-30', location: 'Online', status: 'Upcoming' },
  { id: '10', name: 'UX Design Summit', date: '2024-11-15', location: 'Design Institute', status: 'Upcoming' },
];

const getPaginationItems = (currentPage: number, totalPages: number) => {
    if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1);
    if (currentPage <= 4) return [1, 2, 3, 4, 5, '...', totalPages];
    if (currentPage > totalPages - 4) return [1, '...', totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
    return [1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages];
};

const EventReport: React.FC = () => {
  const [events] = useState<Event[]>(initialEvents);
  const [searchTerm, setSearchTerm] = useState('');
  const [dateRange, setDateRange] = useState({ from: '', to: '' });
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(6);
  const navigate = useNavigate();

  const filteredEvents = useMemo(() =>
    events.filter(event => {
      const searchMatch = (
        event.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.location.toLowerCase().includes(searchTerm.toLowerCase())
      );

      const dateMatch = (
        (!dateRange.from || event.date >= dateRange.from) &&
        (!dateRange.to || event.date <= dateRange.to)
      );

      return searchMatch && dateMatch;
    }),
  [events, searchTerm, dateRange]);

  const totalPages = Math.ceil(filteredEvents.length / itemsPerPage);
  const paginatedEvents = filteredEvents.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);
  const paginationItems = getPaginationItems(currentPage, totalPages);
  
  const getStatusBadge = (status: 'Upcoming' | 'Past' | 'Cancelled') => {
    switch (status) {
      case 'Upcoming': return 'bg-green-100 text-green-800';
      case 'Past': return 'bg-gray-100 text-gray-800';
      case 'Cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-blue-100 text-blue-800';
    }
  };
  
  const handleViewReport = (event: Event) => {
    navigate(`/reports/event-attendance/${event.id}`, { state: { event } });
  };

  const inputClass = "mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-highlight focus:border-transparent";

  return (
    <div className="container mx-auto p-4 sm:p-0">
     <div className="bg-white p-6 rounded-2xl shadow-lg">
      <div className="flex justify-between items-center mb-6 flex-wrap gap-4">
        <h1 className="text-3xl font-bold text-primary">Event Reports</h1>
      </div>

      <div className="mb-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 items-end">
        <div className="lg:col-span-2">
            <label htmlFor="search-report" className="text-sm font-medium text-gray-700">Search</label>
            <div className="relative mt-1">
                <IconSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  id="search-report"
                  type="text"
                  placeholder="Search by name or location..."
                  value={searchTerm}
                  onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-highlight focus:border-transparent"
                />
            </div>
        </div>
        <div>
            <label htmlFor="from-date" className="text-sm font-medium text-gray-700">From</label>
            <input type="date" id="from-date" value={dateRange.from} onChange={e => setDateRange(p => ({...p, from: e.target.value}))} className={inputClass}/>
        </div>
        <div>
            <label htmlFor="to-date" className="text-sm font-medium text-gray-700">To</label>
            <input type="date" id="to-date" value={dateRange.to} onChange={e => setDateRange(p => ({...p, to: e.target.value}))} className={inputClass}/>
        </div>
        <div>
            <label htmlFor="items-per-page" className="text-sm font-medium text-gray-700">Per Page</label>
            <select id="items-per-page" value={itemsPerPage} onChange={e => { setItemsPerPage(Number(e.target.value)); setCurrentPage(1); }} className={`${inputClass} py-[9px]`}>
                <option value={6}>6</option>
                <option value={9}>9</option>
                <option value={12}>12</option>
            </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {paginatedEvents.length > 0 ? paginatedEvents.map(event => (
          <div 
            key={event.id}
            onClick={() => handleViewReport(event)}
            className="bg-gray-50 rounded-lg border border-gray-200 shadow-sm p-5 flex flex-col justify-between hover:shadow-md hover:border-highlight transition-all duration-300 cursor-pointer"
          >
            <div>
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl font-bold text-primary truncate pr-2">{event.name}</h3>
                <span className={`px-2 py-1 font-semibold leading-tight rounded-full text-xs ${getStatusBadge(event.status)}`}>
                    {event.status}
                </span>
              </div>
              <div className="space-y-2 text-sm text-light-text mt-4">
                <p className="flex items-center"><IconEvent className="w-4 h-4 mr-2 text-accent flex-shrink-0" /> {new Date(event.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                <p className="flex items-start"><svg className="w-4 h-4 mr-2 text-accent flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg> {event.location}</p>
              </div>
            </div>
          </div>
        )) : (
          <div className="md:col-span-2 xl:col-span-3 text-center py-10 text-gray-500">
            <p>No event reports found.</p>
          </div>
        )}
      </div>
      
      {totalPages > 1 && (
        <div className="py-5 flex flex-col sm:flex-row items-center justify-between mt-6">
            <span className="text-xs xs:text-sm text-gray-900">
                Showing {Math.min(1 + (currentPage - 1) * itemsPerPage, filteredEvents.length)} to {Math.min(currentPage * itemsPerPage, filteredEvents.length)} of {filteredEvents.length} Entries
            </span>
            <nav aria-label="Pagination">
              <ul className="inline-flex items-center space-x-2">
                <li><button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1} className="w-10 h-10 flex items-center justify-center bg-white border border-gray-300 text-gray-700 font-semibold rounded-full hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors" aria-label="Previous page"><IconChevronLeft className="w-5 h-5" /></button></li>
                {paginationItems.map((item, index) => (<li key={index}>{typeof item === 'string' ? (<span className="px-4 py-2 text-gray-500">...</span>) : (<button onClick={() => setCurrentPage(item)} className={`w-10 h-10 flex items-center justify-center font-semibold rounded-full transition-colors ${currentPage === item ? 'bg-highlight text-white shadow-md' : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-100'}`} aria-current={currentPage === item ? 'page' : undefined}>{item}</button>)}</li>))}
                <li><button onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages} className="w-10 h-10 flex items-center justify-center bg-white border border-gray-300 text-gray-700 font-semibold rounded-full hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors" aria-label="Next page"><IconChevronRight className="w-5 h-5" /></button></li>
              </ul>
            </nav>
        </div>
      )}
     </div>
    </div>
  );
};

export default EventReport;