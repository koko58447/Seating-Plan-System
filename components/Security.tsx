
import React, { useState, useMemo } from 'react';
import { IconLockClosed, IconEye, IconEyeOff, IconSearch, IconChevronLeft, IconChevronRight } from './icons';

const initialActivityLog = [
    { id: '1', action: 'Logged In', ip: '192.168.1.1', date: '2024-07-22 10:30 AM', device: 'Chrome on Windows' },
    { id: '2', action: 'Changed Password', ip: '192.168.1.1', date: '2024-07-21 05:45 PM', device: 'Chrome on Windows' },
    { id: '3', action: 'Logged In', ip: '203.0.113.25', date: '2024-07-20 09:00 AM', device: 'Safari on macOS' },
    { id: '4', action: 'Failed Login Attempt', ip: '10.0.0.5', date: '2024-07-20 08:59 AM', device: 'Unknown' },
    { id: '5', action: '2FA Enabled', ip: '203.0.113.25', date: '2024-07-19 11:00 AM', device: 'Safari on macOS' },
    { id: '6', action: 'Exported Guest List', ip: '192.168.1.1', date: '2024-07-18 02:15 PM', device: 'Chrome on Windows' },
    { id: '7', action: 'Created Event "Summer Gala"', ip: '192.168.1.1', date: '2024-07-18 01:00 PM', device: 'Chrome on Windows' },
];

const getPaginationItems = (currentPage: number, totalPages: number) => {
    if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1);
    if (currentPage <= 4) return [1, 2, 3, 4, 5, '...', totalPages];
    if (currentPage > totalPages - 4) return [1, '...', totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
    return [1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages];
};

const Security: React.FC = () => {
    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showCurrent, setShowCurrent] = useState(false);
    const [showNew, setShowNew] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const [is2faEnabled, setIs2faEnabled] = useState(false);
    
    // State for activity log
    const [activityLog] = useState(initialActivityLog);
    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(5);

    const filteredActivity = useMemo(() =>
        activityLog.filter(log =>
            log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
            log.device.toLowerCase().includes(searchTerm.toLowerCase()) ||
            log.ip.toLowerCase().includes(searchTerm.toLowerCase())
        ), [activityLog, searchTerm]);

    const totalPages = Math.ceil(filteredActivity.length / itemsPerPage);
    const paginatedActivity = filteredActivity.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);
    const paginationItems = getPaginationItems(currentPage, totalPages);

    const handlePasswordChange = (e: React.FormEvent) => {
        e.preventDefault();
        alert('Password change functionality not implemented.');
    };

    return (
        <div className="container mx-auto max-w-4xl space-y-8">
            <h1 className="text-3xl font-bold text-primary">Security Settings</h1>

            <div className="bg-white p-6 rounded-2xl shadow-lg">
                <h2 className="text-2xl font-bold text-primary mb-4">Change Password</h2>
                <form onSubmit={handlePasswordChange} className="space-y-4">
                    <div className="relative">
                        <label className="block text-sm font-medium text-gray-700">Current Password</label>
                        <input type={showCurrent ? 'text' : 'password'} value={currentPassword} onChange={e => setCurrentPassword(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-highlight focus:border-highlight sm:text-sm pr-10" required />
                        <button type="button" onClick={() => setShowCurrent(!showCurrent)} className="absolute inset-y-0 right-0 top-6 pr-3 flex items-center text-gray-500 hover:text-highlight">
                          {showCurrent ? <IconEyeOff className="h-5 w-5" /> : <IconEye className="h-5 w-5" />}
                        </button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="relative">
                            <label className="block text-sm font-medium text-gray-700">New Password</label>
                            <input type={showNew ? 'text' : 'password'} value={newPassword} onChange={e => setNewPassword(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-highlight focus:border-highlight sm:text-sm pr-10" required />
                             <button type="button" onClick={() => setShowNew(!showNew)} className="absolute inset-y-0 right-0 top-6 pr-3 flex items-center text-gray-500 hover:text-highlight">
                                {showNew ? <IconEyeOff className="h-5 w-5" /> : <IconEye className="h-5 w-5" />}
                            </button>
                        </div>
                        <div className="relative">
                            <label className="block text-sm font-medium text-gray-700">Confirm New Password</label>
                            <input type={showConfirm ? 'text' : 'password'} value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-highlight focus:border-highlight sm:text-sm pr-10" required />
                             <button type="button" onClick={() => setShowConfirm(!showConfirm)} className="absolute inset-y-0 right-0 top-6 pr-3 flex items-center text-gray-500 hover:text-highlight">
                                {showConfirm ? <IconEyeOff className="h-5 w-5" /> : <IconEye className="h-5 w-5" />}
                            </button>
                        </div>
                    </div>
                    <div className="flex justify-end">
                        <button type="submit" className="bg-highlight text-white font-bold py-2 px-4 rounded-lg hover:bg-teal-600 transition-colors">Update Password</button>
                    </div>
                </form>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-lg">
                <h2 className="text-2xl font-bold text-primary mb-2">Two-Factor Authentication (2FA)</h2>
                <p className="text-light-text mb-4">Add an extra layer of security to your account by requiring a second verification step.</p>
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <span className="font-medium text-gray-800">Enable 2FA</span>
                    <label htmlFor="2fa-toggle" className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" id="2fa-toggle" className="sr-only peer" checked={is2faEnabled} onChange={() => setIs2faEnabled(!is2faEnabled)} />
                        <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-focus:ring-4 peer-focus:ring-teal-300 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-highlight"></div>
                    </label>
                </div>
                 {is2faEnabled && (
                    <div className="mt-4 p-4 border-l-4 border-highlight bg-teal-50 text-teal-800">
                        <p className="font-semibold">2FA is now enabled.</p>
                        <p className="text-sm">In a real application, this would trigger a setup process with a QR code for an authenticator app.</p>
                    </div>
                )}
            </div>
            
            <div className="bg-white p-6 rounded-2xl shadow-lg">
                 <h2 className="text-2xl font-bold text-primary mb-4">Recent Activity</h2>

                 <div className="mb-4 flex flex-col sm:flex-row justify-between items-center gap-4">
                    <div className="relative w-full sm:w-80">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <IconSearch className="h-5 w-5 text-gray-400" />
                        </div>
                        <input
                        type="text"
                        placeholder="Search activity..."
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

                 <div className="overflow-x-auto border border-gray-200 rounded-lg">
                    <table className="min-w-full leading-normal">
                        <thead>
                            <tr>
                                <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Action</th>
                                <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Device & IP</th>
                                <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Date</th>
                            </tr>
                        </thead>
                         <tbody>
                            {paginatedActivity.length > 0 ? paginatedActivity.map((log) => (
                                <tr key={log.id} className="hover:bg-gray-50">
                                    <td className="px-5 py-4 border-b border-gray-200 text-sm">{log.action}</td>
                                    <td className="px-5 py-4 border-b border-gray-200 text-sm">
                                        <p className="text-gray-900">{log.device}</p>
                                        <p className="text-gray-600 text-xs">{log.ip}</p>
                                    </td>
                                    <td className="px-5 py-4 border-b border-gray-200 text-sm">{log.date}</td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan={3} className="text-center py-10 text-gray-500">No activity found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {totalPages > 1 && (
                    <div className="py-5 flex flex-col sm:flex-row items-center justify-between">
                        <span className="text-xs xs:text-sm text-gray-900">
                            Showing {Math.min(1 + (currentPage - 1) * itemsPerPage, filteredActivity.length)} to {Math.min(currentPage * itemsPerPage, filteredActivity.length)} of {filteredActivity.length} Entries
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

export default Security;