
import React, { useState, useMemo } from 'react';
import { type Guest, type Rank, type Department, type Category } from '../types';
import { IconSearch, IconChevronLeft, IconChevronRight, IconFileExcel, IconFilePdf } from './icons';

// Mock data
const initialCategories: Category[] = [
  { id: '1', name: 'VIP' }, { id: '2', name: 'Staff' }, { id: '3', name: 'Family' },
  { id: '4', name: 'Press' }, { id: '5', name: 'Sponsor' },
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
const initialGuests: Guest[] = Array.from({ length: 30 }, (_, i) => ({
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

const GuestListReport: React.FC = () => {
  const [guests] = useState<Guest[]>(initialGuests);
  const [searchTerm, setSearchTerm] = useState('');
  const [dateRange, setDateRange] = useState({ from: '', to: '' });
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  const ranksMap = useMemo(() => new Map(initialRanks.map(r => [r.id, r.name])), []);
  const departmentsMap = useMemo(() => new Map(initialDepartments.map(d => [d.id, d.name])), []);
  const categoriesMap = useMemo(() => new Map(initialCategories.map(c => [c.id, c.name])), []);

  const filteredGuests = useMemo(() =>
    guests.filter(guest => {
        const nameMatch = guest.name.toLowerCase().includes(searchTerm.toLowerCase());
        const phoneMatch = guest.phone.includes(searchTerm);
        const addressMatch = guest.address.toLowerCase().includes(searchTerm.toLowerCase());
        const rankMatch = ranksMap.get(guest.rankId)?.toLowerCase().includes(searchTerm.toLowerCase());
        const departmentMatch = departmentsMap.get(guest.departmentId)?.toLowerCase().includes(searchTerm.toLowerCase());
        const categoryMatch = categoriesMap.get(guest.categoryId)?.toLowerCase().includes(searchTerm.toLowerCase());

        const searchMatch = nameMatch || phoneMatch || addressMatch || rankMatch || departmentMatch || categoryMatch;
        
        const fromDate = dateRange.from ? new Date(dateRange.from) : null;
        const toDate = dateRange.to ? new Date(dateRange.to) : null;
        const guestDate = new Date(guest.registeredDate);

        let dateMatch = true;
        if (fromDate && guestDate < fromDate) dateMatch = false;
        if (toDate && guestDate > toDate) dateMatch = false;
        
        return searchMatch && dateMatch;
    }), [guests, searchTerm, dateRange, ranksMap, departmentsMap, categoriesMap]);

  const totalPages = Math.ceil(filteredGuests.length / itemsPerPage);
  const paginatedGuests = filteredGuests.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);
  const paginationItems = getPaginationItems(currentPage, totalPages);

  const handleExportExcel = () => alert("Export to Excel functionality not implemented.");
  const handleExportPdf = () => alert("Export to PDF functionality not implemented.");

  return (
    <div className="container mx-auto p-4 sm:p-0">
     <div className="bg-white p-6 rounded-2xl shadow-lg">
      <div className="flex justify-between items-center mb-6 flex-wrap gap-4">
        <h1 className="text-3xl font-bold text-primary">Guestlist Report</h1>
        <div className="flex items-center space-x-2">
            <button onClick={handleExportExcel} className="flex items-center bg-green-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-green-700 transition-colors shadow">
                <IconFileExcel className="h-5 w-5 mr-2"/> Excel
            </button>
            <button onClick={handleExportPdf} className="flex items-center bg-red-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-red-700 transition-colors shadow">
                <IconFilePdf className="h-5 w-5 mr-2"/> PDF
            </button>
        </div>
      </div>

      <div className="mb-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
         <div className="lg:col-span-2">
            <label className="text-sm font-medium text-gray-700">Search</label>
            <div className="relative mt-1">
                <IconSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"/>
                <input type="text" placeholder="Search guests..." value={searchTerm} onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }} className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-highlight"/>
            </div>
         </div>
         <div>
            <label htmlFor="from-date" className="text-sm font-medium text-gray-700">From</label>
            <input type="date" id="from-date" value={dateRange.from} onChange={e => setDateRange(p => ({...p, from: e.target.value}))} className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-highlight"/>
         </div>
         <div>
            <label htmlFor="to-date" className="text-sm font-medium text-gray-700">To</label>
            <input type="date" id="to-date" value={dateRange.to} onChange={e => setDateRange(p => ({...p, to: e.target.value}))} className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-highlight"/>
         </div>
      </div>
      
       <div className="mb-4 flex justify-end">
           <div className="flex items-center gap-2">
               <span className="text-sm text-gray-700">Per Page:</span>
               <select value={itemsPerPage} onChange={e => { setItemsPerPage(Number(e.target.value)); setCurrentPage(1); }} className="px-2 py-1 border border-gray-300 rounded-md">
                   <option value={10}>10</option>
                   <option value={20}>20</option>
                   <option value={50}>50</option>
               </select>
           </div>
       </div>

      <div className="overflow-hidden border border-gray-200 rounded-lg">
        <div className="overflow-x-auto">
            <table className="min-w-full leading-normal">
              <thead>
                  <tr>
                    <th className="px-5 py-4 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Name</th>
                    <th className="px-5 py-4 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Category</th>
                    <th className="px-5 py-4 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Rank</th>
                    <th className="px-5 py-4 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Department</th>
                    <th className="px-5 py-4 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Phone</th>
                    <th className="px-5 py-4 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Address</th>
                    <th className="px-5 py-4 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Registered</th>
                  </tr>
              </thead>
              <tbody>
                  {paginatedGuests.length > 0 ? paginatedGuests.map((guest) => (
                    <tr key={guest.id} className="hover:bg-teal-50 transition-colors duration-150">
                        <td className="px-5 py-5 border-b border-gray-200 bg-transparent text-sm">{guest.name}</td>
                        <td className="px-5 py-5 border-b border-gray-200 bg-transparent text-sm">{categoriesMap.get(guest.categoryId) || 'N/A'}</td>
                        <td className="px-5 py-5 border-b border-gray-200 bg-transparent text-sm">{ranksMap.get(guest.rankId) || 'N/A'}</td>
                        <td className="px-5 py-5 border-b border-gray-200 bg-transparent text-sm">{departmentsMap.get(guest.departmentId) || 'N/A'}</td>
                        <td className="px-5 py-5 border-b border-gray-200 bg-transparent text-sm">{guest.phone}</td>
                        <td className="px-5 py-5 border-b border-gray-200 bg-transparent text-sm whitespace-nowrap">{guest.address}</td>
                        <td className="px-5 py-5 border-b border-gray-200 bg-transparent text-sm">{guest.registeredDate}</td>
                    </tr>
                  )) : (
                    <tr>
                      <td colSpan={7} className="text-center py-10 text-gray-500">No guests found.</td>
                    </tr>
                  )}
              </tbody>
            </table>
        </div>
      </div>
      
      {totalPages > 1 && (
        <div className="py-5 flex flex-col sm:flex-row items-center justify-between">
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
    </div>
  );
};

export default GuestListReport;
