import React, { useState, useMemo } from 'react';
import { type Account } from '../types';
import { IconPlus, IconPencil, IconTrash, IconX, IconSearch, IconChevronLeft, IconChevronRight, IconEye, IconEyeOff } from './icons';
import ConfirmationModal from './ConfirmationModal';

const allPermissions = ['Dashboard', 'Set Seating Plan', 'Create Event', 'Reports', 'User Management', 'Security'];

const initialAccounts: Account[] = [
  { id: '1', name: 'Alice Johnson', email: 'alice@example.com', status: 'Active', permissions: ['Dashboard', 'Set Seating Plan', 'Create Event', 'Reports', 'User Management', 'Security'] },
  { id: '2', name: 'Bob Smith', email: 'bob@example.com', status: 'Active', permissions: ['Set Seating Plan', 'Create Event', 'Reports'] },
  { id: '3', name: 'Charlie Brown', email: 'charlie@example.com', status: 'Inactive', permissions: ['Dashboard', 'Reports'] },
];

const getPaginationItems = (currentPage: number, totalPages: number) => {
    if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1);
    if (currentPage <= 4) return [1, 2, 3, 4, 5, '...', totalPages];
    if (currentPage > totalPages - 4) return [1, '...', totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
    return [1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages];
};

const ManageAccount: React.FC = () => {
  const [accounts, setAccounts] = useState<Account[]>(initialAccounts);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [currentAccount, setCurrentAccount] = useState<Partial<Account> | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);

  const filteredAccounts = useMemo(() =>
    accounts.filter(acc =>
      acc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      acc.email.toLowerCase().includes(searchTerm.toLowerCase())
    ), [accounts, searchTerm]);

  const totalPages = Math.ceil(filteredAccounts.length / itemsPerPage);
  const paginatedAccounts = filteredAccounts.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);
  const paginationItems = getPaginationItems(currentPage, totalPages);

  const handleOpenModal = (account?: Account) => {
    setCurrentAccount(account || { permissions: [], status: 'Active' });
    setIsModalOpen(true);
  };
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setCurrentAccount(null);
  };

  const handleSave = (accountData: Partial<Account>) => {
    if (accountData.id) {
      setAccounts(accounts.map(a => a.id === accountData.id ? { ...a, ...accountData } as Account : a));
    } else {
      setAccounts([...accounts, { ...accountData, id: Date.now().toString() } as Account]);
    }
    handleCloseModal();
  };

  const handleDelete = (id: string) => {
    setDeletingId(id);
    setIsConfirmOpen(true);
  };

  const confirmDelete = () => {
    if (deletingId) {
      setAccounts(accounts.filter(a => a.id !== deletingId));
    }
    setIsConfirmOpen(false);
    setDeletingId(null);
  };
  
  const getStatusBadge = (status: 'Active' | 'Inactive') => status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800';

  return (
    <div className="container mx-auto p-4 sm:p-0">
     <div className="bg-white p-6 rounded-2xl shadow-lg">
      <div className="flex justify-between items-center mb-6 flex-wrap gap-4">
        <h1 className="text-3xl font-bold text-primary">Manage Accounts</h1>
        <button onClick={() => handleOpenModal()} className="flex items-center bg-highlight text-white font-bold py-2 px-4 rounded-lg hover:bg-teal-600 transition-colors shadow hover:shadow-md">
          <IconPlus className="h-5 w-5 mr-2" /> Add Account
        </button>
      </div>

      <div className="mb-4 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="relative w-full sm:w-80"><div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><IconSearch className="h-5 w-5 text-gray-400" /></div><input type="text" placeholder="Search accounts..." value={searchTerm} onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }} className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-highlight focus:border-transparent"/></div>
        <div className="flex items-center gap-2"><span className="text-sm text-gray-700">Per Page:</span><select value={itemsPerPage} onChange={e => { setItemsPerPage(Number(e.target.value)); setCurrentPage(1); }} className="px-2 py-1 border border-gray-300 rounded-md"><option value={5}>5</option><option value={10}>10</option><option value={20}>20</option></select></div>
      </div>

      <div className="overflow-hidden border border-gray-200 rounded-lg"><div className="overflow-x-auto"><table className="min-w-full leading-normal">
        <thead><tr>
            <th className="px-5 py-4 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">User</th>
            <th className="px-5 py-4 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Permissions</th>
            <th className="px-5 py-4 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Status</th>
            <th className="px-5 py-4 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Actions</th>
        </tr></thead>
        <tbody>
            {paginatedAccounts.length > 0 ? paginatedAccounts.map((account) => (
            <tr key={account.id} className="hover:bg-teal-50 transition-colors duration-150">
                <td className="px-5 py-5 border-b border-gray-200 bg-transparent text-sm">
                    <p className="text-gray-900 font-semibold">{account.name}</p>
                    <p className="text-gray-600">{account.email}</p>
                </td>
                <td className="px-5 py-5 border-b border-gray-200 bg-transparent text-sm">
                    <div className="flex flex-wrap gap-1 max-w-xs">
                        {account.permissions.slice(0, 2).map(p => (
                            <span key={p} className="px-2 py-1 text-xs bg-gray-200 text-gray-800 rounded-full">{p}</span>
                        ))}
                        {account.permissions.length > 2 && (
                            <span className="px-2 py-1 text-xs bg-gray-200 text-gray-800 rounded-full">+{account.permissions.length - 2} more</span>
                        )}
                        {account.permissions.length === 0 && <span className="text-xs text-gray-500 italic">No permissions</span>}
                    </div>
                </td>
                <td className="px-5 py-5 border-b border-gray-200 bg-transparent text-sm"><span className={`px-2 py-1 font-semibold leading-tight rounded-full text-xs ${getStatusBadge(account.status)}`}>{account.status}</span></td>
                <td className="px-5 py-5 border-b border-gray-200 bg-transparent text-sm"><div className="flex items-center space-x-3"><button onClick={() => handleOpenModal(account)} className="text-indigo-600 hover:text-indigo-900"><IconPencil className="w-5 h-5"/></button><button onClick={() => handleDelete(account.id)} className="text-red-600 hover:text-red-900"><IconTrash className="w-5 h-5"/></button></div></td>
            </tr>
            )) : (<tr><td colSpan={4} className="text-center py-10 text-gray-500">No accounts found.</td></tr>)}
        </tbody>
      </table></div></div>
      
      {totalPages > 1 && (
        <div className="py-5 flex flex-col sm:flex-row items-center justify-between">
            <span className="text-xs xs:text-sm text-gray-900">Showing {Math.min(1 + (currentPage - 1) * itemsPerPage, filteredAccounts.length)} to {Math.min(currentPage * itemsPerPage, filteredAccounts.length)} of {filteredAccounts.length} Entries</span>
            <nav aria-label="Pagination"><ul className="inline-flex items-center space-x-2">
                <li><button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1} className="w-10 h-10 flex items-center justify-center bg-white border border-gray-300 text-gray-700 font-semibold rounded-full hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors" aria-label="Previous page"><IconChevronLeft className="w-5 h-5" /></button></li>
                {paginationItems.map((item, index) => (<li key={index}>{typeof item === 'string' ? (<span className="px-4 py-2 text-gray-500">...</span>) : (<button onClick={() => setCurrentPage(item)} className={`w-10 h-10 flex items-center justify-center font-semibold rounded-full transition-colors ${currentPage === item ? 'bg-highlight text-white shadow-md' : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-100'}`} aria-current={currentPage === item ? 'page' : undefined}>{item}</button>)}</li>))}
                <li><button onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages} className="w-10 h-10 flex items-center justify-center bg-white border border-gray-300 text-gray-700 font-semibold rounded-full hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors" aria-label="Next page"><IconChevronRight className="w-5 h-5" /></button></li>
            </ul></nav>
        </div>
      )}
     </div>
      {isModalOpen && currentAccount && (<AccountModal account={currentAccount} onSave={handleSave} onClose={handleCloseModal} />)}
      <ConfirmationModal
        isOpen={isConfirmOpen}
        onClose={() => setIsConfirmOpen(false)}
        onConfirm={confirmDelete}
        title="Confirm Deletion"
        message="Are you sure you want to delete this account? This action cannot be undone."
      />
    </div>
  );
};

interface AccountModalProps {
  account: Partial<Account>;
  onSave: (account: Partial<Account>) => void;
  onClose: () => void;
}

const AccountModal: React.FC<AccountModalProps> = ({ account, onSave, onClose }) => {
    const [formData, setFormData] = useState(account);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const inputClass = "mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-highlight focus:border-highlight sm:text-sm";


    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handlePermissionChange = (permission: string) => {
        const currentPermissions = formData.permissions || [];
        const newPermissions = currentPermissions.includes(permission)
            ? currentPermissions.filter(p => p !== permission)
            : [...currentPermissions, permission];
        setFormData({ ...formData, permissions: newPermissions });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(formData);
    };
    
    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center"><div className="bg-white rounded-lg shadow-xl p-6 sm:p-8 w-full max-w-2xl m-4 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6"><h2 className="text-2xl font-bold text-primary">{formData.id ? 'Edit Account' : 'Add New Account'}</h2><button onClick={onClose}><IconX className="h-6 w-6 text-gray-500 hover:text-gray-800"/></button></div>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div><label htmlFor="name" className="block text-sm font-medium text-gray-700">Full Name</label><input type="text" name="name" id="name" value={formData.name || ''} onChange={handleChange} className={inputClass} required /></div>
                    <div><label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address</label><input type="email" name="email" id="email" value={formData.email || ''} onChange={handleChange} className={inputClass} required /></div>
                    
                    <div className="relative">
                        <label className="block text-sm font-medium text-gray-700" htmlFor="password">{formData.id ? 'New Password' : 'Password'}</label>
                        <input type={showPassword ? 'text' : 'password'} name="password" id="password" className={`${inputClass} pr-10`} placeholder={formData.id ? "Leave blank to keep unchanged" : ""} required={!formData.id} />
                        <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute inset-y-0 right-0 top-6 pr-3 flex items-center text-gray-500 hover:text-highlight">
                            {showPassword ? <IconEyeOff className="h-5 w-5" /> : <IconEye className="h-5 w-5" />}
                        </button>
                    </div>

                    <div className="relative">
                       <label className="block text-sm font-medium text-gray-700" htmlFor="confirmPassword">Confirm Password</label>
                        <input type={showConfirmPassword ? 'text' : 'password'} name="confirmPassword" id="confirmPassword" className={`${inputClass} pr-10`} placeholder={formData.id ? "Leave blank to keep unchanged" : ""} required={!formData.id} />
                        <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="absolute inset-y-0 right-0 top-6 pr-3 flex items-center text-gray-500 hover:text-highlight">
                            {showConfirmPassword ? <IconEyeOff className="h-5 w-5" /> : <IconEye className="h-5 w-5" />}
                        </button>
                    </div>

                    <div><label htmlFor="status" className="block text-sm font-medium text-gray-700">Status</label><select name="status" id="status" value={formData.status || 'Active'} onChange={handleChange} className={inputClass} required><option>Active</option><option>Inactive</option></select></div>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Permissions</label>
                    <div className="mt-2 grid grid-cols-2 sm:grid-cols-3 gap-2 border p-3 rounded-md">
                        {allPermissions.map(permission => (
                        <label key={permission} className="flex items-center space-x-2"><input type="checkbox" checked={formData.permissions?.includes(permission)} onChange={() => handlePermissionChange(permission)} className="h-4 w-4 text-highlight focus:ring-highlight border-gray-300 rounded"/><span>{permission}</span></label>
                        ))}
                    </div>
                </div>
                <div className="flex justify-end space-x-3 pt-4"><button type="button" onClick={onClose} className="bg-gray-200 text-gray-800 font-bold py-2 px-4 rounded-lg hover:bg-gray-300 transition-colors">Cancel</button><button type="submit" className="bg-highlight text-white font-bold py-2 px-4 rounded-lg hover:bg-teal-600 transition-colors">Save Account</button></div>
            </form>
        </div></div>
    );
}

export default ManageAccount;