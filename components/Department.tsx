import React, { useState, useMemo } from 'react';
import { type Department } from '../types';
import { IconPlus, IconPencil, IconTrash, IconX, IconSearch, IconChevronLeft, IconChevronRight, IconFileExcel, IconFilePdf } from './icons';
import ConfirmationModal from './ConfirmationModal';

const initialDepartments: Department[] = [
  { id: '1', name: 'Human Resources', seniority: 1 },
  { id: '2', name: 'Engineering', seniority: 2 },
  { id: '3', name: 'Marketing', seniority: 3 },
  { id: '4', name: 'Sales', seniority: 4 },
  { id: '5', name: 'Support', seniority: 5 },
];

const getPaginationItems = (currentPage: number, totalPages: number) => {
    if (totalPages <= 7) {
        return Array.from({ length: totalPages }, (_, i) => i + 1);
    }
    if (currentPage <= 4) {
        return [1, 2, 3, 4, 5, '...', totalPages];
    }
    if (currentPage > totalPages - 4) {
        return [1, '...', totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
    }
    return [1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages];
};

const ManageDepartment: React.FC = () => {
  const [departments, setDepartments] = useState<Department[]>(initialDepartments);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [currentDepartment, setCurrentDepartment] = useState<Partial<Department> | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);

  const filteredDepartments = useMemo(() =>
    departments.filter(department =>
      department.name.toLowerCase().includes(searchTerm.toLowerCase())
    ), [departments, searchTerm]);

  const totalPages = Math.ceil(filteredDepartments.length / itemsPerPage);
  const paginatedDepartments = filteredDepartments.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);
  const paginationItems = getPaginationItems(currentPage, totalPages);

  const handleOpenModal = (department?: Department) => {
    setCurrentDepartment(department || { seniority: 0 });
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setCurrentDepartment(null);
  };

  const handleSave = (departmentData: Partial<Department>) => {
    if (departmentData.id) {
      setDepartments(departments.map(d => d.id === departmentData.id ? { ...d, ...departmentData } as Department : d));
    } else {
      setDepartments([...departments, { ...departmentData, id: Date.now().toString() } as Department]);
    }
    handleCloseModal();
  };

  const handleDelete = (id: string) => {
    setDeletingId(id);
    setIsConfirmOpen(true);
  };

  const confirmDelete = () => {
    if(deletingId) {
        setDepartments(departments.filter(d => d.id !== deletingId));
    }
    setIsConfirmOpen(false);
    setDeletingId(null);
  };

  const handleExportExcel = () => alert("Export to Excel functionality not implemented.");
  const handleExportPdf = () => alert("Export to PDF functionality not implemented.");

  return (
    <div className="container mx-auto p-4 sm:p-0">
     <div className="bg-white p-6 rounded-2xl shadow-lg">
      <div className="flex justify-between items-center mb-6 flex-wrap gap-4">
        <h1 className="text-3xl font-bold text-primary">Manage Departments</h1>
        <div className="flex items-center space-x-2">
            <button onClick={handleExportExcel} className="flex items-center bg-green-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-green-700 transition-colors shadow">
                <IconFileExcel className="h-5 w-5 mr-2"/> Excel
            </button>
            <button onClick={handleExportPdf} className="flex items-center bg-red-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-red-700 transition-colors shadow">
                <IconFilePdf className="h-5 w-5 mr-2"/> PDF
            </button>
            <button onClick={() => handleOpenModal()} className="flex items-center bg-highlight text-white font-bold py-2 px-4 rounded-lg hover:bg-teal-600 transition-colors shadow hover:shadow-md">
              <IconPlus className="h-5 w-5 mr-2" />
              Add Department
            </button>
        </div>
      </div>

      <div className="mb-4 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="relative w-full sm:w-80">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <IconSearch className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search departments..."
              value={searchTerm}
              onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-highlight focus:border-transparent"
            />
        </div>
        <div className="flex items-center gap-2">
            <span className="text-sm text-gray-700">Per Page:</span>
            <select value={itemsPerPage} onChange={e => { setItemsPerPage(Number(e.target.value)); setCurrentPage(1); }} className="px-2 py-1 border border-gray-300 rounded-md">
                <option value={5}>5</option>
                <option value={10}>10</option>
                <option value={20}>20</option>
            </select>
        </div>
      </div>

      <div className="overflow-hidden border border-gray-200 rounded-lg">
        <div className="overflow-x-auto">
            <table className="min-w-full leading-normal">
              <thead>
                  <tr>
                    <th className="px-5 py-4 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Department Name</th>
                    <th className="px-5 py-4 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Seniority</th>
                    <th className="px-5 py-4 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Actions</th>
                  </tr>
              </thead>
              <tbody>
                  {paginatedDepartments.length > 0 ? paginatedDepartments.map((department) => (
                    <tr key={department.id} className="hover:bg-teal-50 transition-colors duration-150">
                        <td className="px-5 py-5 border-b border-gray-200 bg-transparent text-sm">{department.name}</td>
                        <td className="px-5 py-5 border-b border-gray-200 bg-transparent text-sm">{department.seniority}</td>
                        <td className="px-5 py-5 border-b border-gray-200 bg-transparent text-sm">
                        <div className="flex items-center space-x-3">
                            <button onClick={() => handleOpenModal(department)} className="text-indigo-600 hover:text-indigo-900"><IconPencil className="w-5 h-5"/></button>
                            <button onClick={() => handleDelete(department.id)} className="text-red-600 hover:text-red-900"><IconTrash className="w-5 h-5"/></button>
                        </div>
                        </td>
                    </tr>
                  )) : (
                    <tr>
                      <td colSpan={3} className="text-center py-10 text-gray-500">No departments found.</td>
                    </tr>
                  )}
              </tbody>
            </table>
        </div>
      </div>
      
      {totalPages > 1 && (
        <div className="py-5 flex flex-col sm:flex-row items-center justify-between">
            <span className="text-xs xs:text-sm text-gray-900">
                Showing {Math.min(1 + (currentPage - 1) * itemsPerPage, filteredDepartments.length)} to {Math.min(currentPage * itemsPerPage, filteredDepartments.length)} of {filteredDepartments.length} Entries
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
      {isModalOpen && currentDepartment && (
        <DepartmentModal department={currentDepartment} onSave={handleSave} onClose={handleCloseModal} />
      )}
      <ConfirmationModal
        isOpen={isConfirmOpen}
        onClose={() => setIsConfirmOpen(false)}
        onConfirm={confirmDelete}
        title="Confirm Deletion"
        message="Are you sure you want to delete this department? This action cannot be undone."
      />
    </div>
  );
};

interface DepartmentModalProps {
  department: Partial<Department>;
  onSave: (department: Partial<Department>) => void;
  onClose: () => void;
}

const DepartmentModal: React.FC<DepartmentModalProps> = ({ department, onSave, onClose }) => {
    const [formData, setFormData] = useState(department);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value, type } = e.target;
        setFormData({ ...formData, [name]: type === 'number' ? parseInt(value, 10) || 0 : value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(formData);
    };
    
    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center">
            <div className="bg-white rounded-lg shadow-xl p-6 sm:p-8 w-full max-w-md m-4 max-h-full overflow-y-auto">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-primary">{formData.id ? 'Edit Department' : 'Add New Department'}</h2>
                    <button onClick={onClose}><IconX className="h-6 w-6 text-gray-500 hover:text-gray-800"/></button>
                </div>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700">Department Name</label>
                        <input type="text" name="name" id="name" value={formData.name || ''} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-highlight focus:border-highlight sm:text-sm" required />
                    </div>
                     <div>
                        <label htmlFor="seniority" className="block text-sm font-medium text-gray-700">Seniority</label>
                        <input type="number" name="seniority" id="seniority" value={formData.seniority || 0} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-highlight focus:border-highlight sm:text-sm" required />
                    </div>
                    <div className="flex justify-end space-x-3 pt-4">
                        <button type="button" onClick={onClose} className="bg-gray-200 text-gray-800 font-bold py-2 px-4 rounded-lg hover:bg-gray-300 transition-colors">Cancel</button>
                        <button type="submit" className="bg-highlight text-white font-bold py-2 px-4 rounded-lg hover:bg-teal-600 transition-colors">Save Department</button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default ManageDepartment;