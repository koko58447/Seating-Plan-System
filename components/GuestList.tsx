

import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { type Guest, type Rank, type Department, type Category } from '../types';
import { IconPlus, IconPencil, IconSearch, IconChevronLeft, IconChevronRight, IconStar, IconBriefcase, IconTrash, IconTag } from './icons';
import ConfirmationModal from './ConfirmationModal';

// Mock data - in a real app, this would come from an API
const initialCategories: Category[] = [
  { id: '1', name: 'VIP' },
  { id: '2', name: 'Staff' },
  { id: '3', name: 'Family' },
  { id: '4', name: 'Press' },
  { id: '5', name: 'Sponsor' },
];
const initialRanks: Rank[] = [
  { id: '1', name: 'Super Admin', seniority: 1 }, { id: '2', name: 'Admin', seniority: 2 },
  { id: '3', name: 'Event Manager', seniority: 3 }, { id: '4', name: 'Staff', seniority: 4 },
  { id: '5', name: 'Viewer', seniority: 5 },
];
const initialDepartments: Department[] = [
  { id: '1', name: 'Human Resources', seniority: 1 }, { id: '2', name: 'Engineering', seniority: 2 },
  { id: '3', name: 'Marketing', seniority: 3 }, { id: '4', name: 'Sales', seniority: 4 },
  { id: '5', name: 'Support', seniority: 5 },
];
const initialGuests: Guest[] = Array.from({ length: 18 }, (_, i) => ({
    id: `${i + 1}`,
    name: `Guest Name ${i + 1}`,
    rankId: initialRanks[i % initialRanks.length].id,
    departmentId: initialDepartments[i % initialDepartments.length].id,
    categoryId: initialCategories[i % initialCategories.length].id,
    phone: `09-${String(Math.floor(Math.random() * 999999999)).padStart(9, '0')}`,
    address: `${123 + i} Main St, Anytown, USA`,
    registeredDate: new Date(Date.now() - Math.floor(Math.random() * 30) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
}));

const getPaginationItems = (currentPage: number, totalPages: number) => {
    if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1);
    if (currentPage <= 4) return [1, 2, 3, 4, 5, '...', totalPages];
    if (currentPage > totalPages - 4) return [1, '...', totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
    return [1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages];
};

const GuestList: React.FC = () => {
  const [guests, setGuests] = useState<Guest[]>(initialGuests);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(6);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const navigate = useNavigate();

  const ranksMap = useMemo(() => new Map(initialRanks.map(r => [r.id, r.name])), []);
  const departmentsMap = useMemo(() => new Map(initialDepartments.map(d => [d.id, d.name])), []);
  const categoriesMap = useMemo(() => new Map(initialCategories.map(c => [c.id, c.name])), []);

  const handleDelete = (guestId: string) => {
    setDeletingId(guestId);
    setIsConfirmOpen(true);
  };

  const confirmDelete = () => {
    if(deletingId) {
        setGuests(prevGuests => prevGuests.filter(guest => guest.id !== deletingId));
    }
    setIsConfirmOpen(false);
    setDeletingId(null);
  };

  const filteredGuests = useMemo(() =>
    guests.filter(guest =>
      guest.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      guest.phone.includes(searchTerm) ||
      guest.address.toLowerCase().includes(searchTerm.toLowerCase())
    ), [guests, searchTerm]);

  const totalPages = Math.ceil(filteredGuests.length / itemsPerPage);
  const paginatedGuests = filteredGuests.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);
  const paginationItems = getPaginationItems(currentPage, totalPages);

  return (
    <div className="container mx-auto p-4 sm:p-0">
     <div className="bg-white p-6 rounded-2xl shadow-lg">
      <div className="flex justify-between items-center mb-6 flex-wrap gap-4">
        <h1 className="text-3xl font-bold text-primary">Guest List</h1>
        <button onClick={() => navigate('/create-event/guest-list/add')} className="flex items-center bg-highlight text-white font-bold py-2 px-4 rounded-lg hover:bg-teal-600 transition-colors shadow hover:shadow-md">
          <IconPlus className="h-5 w-5 mr-2" />
          Add New Guest
        </button>
      </div>

      <div className="mb-6 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="relative w-full sm:w-80">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <IconSearch className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search guests..."
              value={searchTerm}
              onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-highlight focus:border-transparent"
            />
        </div>
        <div className="flex items-center gap-2">
            <span className="text-sm text-gray-700">Per Page:</span>
            <select value={itemsPerPage} onChange={e => { setItemsPerPage(Number(e.target.value)); setCurrentPage(1); }} className="px-2 py-1 border border-gray-300 rounded-md">
                <option value={6}>6</option>
                <option value={9}>9</option>
                <option value={12}>12</option>
            </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {paginatedGuests.length > 0 ? paginatedGuests.map(guest => (
          <div key={guest.id} className="bg-gray-50 rounded-lg border border-gray-200 shadow-sm p-5 flex flex-col justify-between hover:shadow-md hover:border-highlight transition-all duration-300 relative">
            <div>
              <h3 className="text-xl font-bold text-primary truncate mb-2">{guest.name}</h3>
              <div className="space-y-2 text-sm text-light-text">
                <p className="flex items-center"><IconTag className="w-4 h-4 mr-2 text-accent" /> {categoriesMap.get(guest.categoryId) || 'N/A'}</p>
                <p className="flex items-center"><IconStar className="w-4 h-4 mr-2 text-accent" /> {ranksMap.get(guest.rankId) || 'N/A'}</p>
                <p className="flex items-center"><IconBriefcase className="w-4 h-4 mr-2 text-accent" /> {departmentsMap.get(guest.departmentId) || 'N/A'}</p>
                <p className="flex items-center"><svg className="w-4 h-4 mr-2 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg> {guest.phone}</p>
                <p className="flex items-start"><svg className="w-4 h-4 mr-2 text-accent flex-shrink-0 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg> {guest.address}</p>
              </div>
            </div>
            <div className="absolute top-4 right-4 flex items-center space-x-1">
                <button onClick={() => navigate(`/create-event/guest-list/edit/${guest.id}`)} className="text-indigo-600 hover:text-indigo-900 p-2 rounded-full hover:bg-indigo-100 transition-colors" aria-label={`Edit ${guest.name}`}>
                    <IconPencil className="w-5 h-5"/>
                </button>
                <button onClick={() => handleDelete(guest.id)} className="text-red-600 hover:text-red-900 p-2 rounded-full hover:bg-red-100 transition-colors" aria-label={`Delete ${guest.name}`}>
                    <IconTrash className="w-5 h-5"/>
                </button>
            </div>
          </div>
        )) : (
          <div className="md:col-span-2 xl:col-span-3 text-center py-10 text-gray-500">
            <p>No guests found matching your search.</p>
          </div>
        )}
      </div>
      
      {totalPages > 1 && (
        <div className="py-5 flex flex-col sm:flex-row items-center justify-between mt-6">
            <span className="text-xs xs:text-sm text-gray-900">
                Showing {Math.min(1 + (currentPage - 1) * itemsPerPage, filteredGuests.length)} to {Math.min(currentPage * itemsPerPage, filteredGuests.length)} of {filteredGuests.length} Entries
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
     <ConfirmationModal
        isOpen={isConfirmOpen}
        onClose={() => setIsConfirmOpen(false)}
        onConfirm={confirmDelete}
        title="Confirm Deletion"
        message="Are you sure you want to delete this guest? This action cannot be undone."
      />
    </div>
  );
};

export default GuestList;