import React, { useState, useMemo } from 'react';
import { type Information } from '../types';
import { IconPlus, IconPencil, IconTrash, IconX } from './icons';

const initialInformation: Information[] = [
  { id: '1', title: 'Venue Policies', content: 'Details about venue rules and regulations.', category: 'Policy', lastUpdated: '2024-07-21' },
  { id: '2', title: 'Catering Menu Options', content: 'List of available food and beverage packages.', category: 'Services', lastUpdated: '2024-07-18' },
  { id: '3', title: 'Emergency Contacts', content: 'Contact list for on-site emergencies.', category: 'Safety', lastUpdated: '2024-06-30' },
  { id: '4', title: 'AV Equipment Guide', content: 'Instructions for using projectors and sound systems.', category: 'Technical', lastUpdated: '2024-07-20' },
  { id: '5', title: 'Parking Information', content: 'Details on guest parking and valet services.', category: 'Logistics', lastUpdated: '2024-07-15' },
  { id: '6', title: 'Wi-Fi Access Details', content: 'Network name and password for guests.', category: 'Services', lastUpdated: '2024-07-22' },
  { id: '7', title: 'Vendor Load-in Schedule', content: 'Timetable for vendor arrivals and setup.', category: 'Logistics', lastUpdated: '2024-07-19' },
  { id: '8', title: 'Accessibility Notes', content: 'Information on wheelchair access and other accommodations.', category: 'Policy', lastUpdated: '2024-05-10' },
];

const ManageInformation: React.FC = () => {
  const [information, setInformation] = useState<Information[]>(initialInformation);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentInfo, setCurrentInfo] = useState<Partial<Information> | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);

  const filteredInformation = useMemo(() => 
    information.filter(info =>
      info.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      info.category.toLowerCase().includes(searchTerm.toLowerCase())
    ), [information, searchTerm]);

  const totalPages = Math.ceil(filteredInformation.length / itemsPerPage);
  const paginatedInformation = filteredInformation.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const handleOpenModal = (info?: Information) => {
    setCurrentInfo(info || {});
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setCurrentInfo(null);
  };

  const handleSave = (infoData: Partial<Information>) => {
    const updatedInfo = { ...infoData, lastUpdated: new Date().toISOString().split('T')[0] };
    if (updatedInfo.id) {
      setInformation(information.map(i => i.id === updatedInfo.id ? { ...i, ...updatedInfo } as Information : i));
    } else {
      setInformation([...information, { ...updatedInfo, id: Date.now().toString() } as Information]);
    }
    handleCloseModal();
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this information?')) {
        setInformation(information.filter(i => i.id !== id));
    }
  };

  return (
    <div className="container mx-auto">
      <div className="flex justify-between items-center mb-6 flex-wrap gap-4">
        <h1 className="text-3xl font-bold text-primary">Manage Information</h1>
        <button onClick={() => handleOpenModal()} className="flex items-center bg-highlight text-white font-bold py-2 px-4 rounded-lg hover:bg-teal-600 transition-colors">
          <IconPlus className="h-5 w-5 mr-2" />
          Add Information
        </button>
      </div>
      
       <div className="mb-4 flex flex-col sm:flex-row justify-between items-center gap-4">
        <input
          type="text"
          placeholder="Search information..."
          value={searchTerm}
          onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
          className="w-full sm:w-auto px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-highlight focus:border-highlight"
        />
        <div className="flex items-center gap-2">
            <span className="text-sm text-gray-700">Per Page:</span>
            <select value={itemsPerPage} onChange={e => { setItemsPerPage(Number(e.target.value)); setCurrentPage(1); }} className="px-2 py-1 border border-gray-300 rounded-md">
                <option value={5}>5</option>
                <option value={10}>10</option>
                <option value={20}>20</option>
            </select>
        </div>
      </div>

      <div className="bg-white shadow-md rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
            <table className="min-w-full leading-normal">
            <thead>
                <tr>
                    <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-50 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Title</th>
                    <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-50 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Category</th>
                    <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-50 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Last Updated</th>
                    <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-50 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Actions</th>
                </tr>
            </thead>
            <tbody>
                {paginatedInformation.length > 0 ? paginatedInformation.map((info) => (
                <tr key={info.id} className="hover:bg-gray-50">
                    <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                        <p className="text-gray-900 whitespace-no-wrap">{info.title}</p>
                        <p className="text-gray-600 whitespace-no-wrap text-xs">{info.content.substring(0,50)}...</p>
                    </td>
                    <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                        <span className="px-2 py-1 font-semibold leading-tight rounded-full text-xs bg-indigo-100 text-indigo-800">
                            {info.category}
                        </span>
                    </td>
                    <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">{info.lastUpdated}</td>
                    <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                    <div className="flex items-center space-x-3">
                        <button onClick={() => handleOpenModal(info)} className="text-indigo-600 hover:text-indigo-900"><IconPencil className="w-5 h-5"/></button>
                        <button onClick={() => handleDelete(info.id)} className="text-red-600 hover:text-red-900"><IconTrash className="w-5 h-5"/></button>
                    </div>
                    </td>
                </tr>
                )) : (
                  <tr>
                    <td colSpan={4} className="text-center py-10 text-gray-500">No information found.</td>
                  </tr>
                )}
            </tbody>
            </table>
        </div>
      </div>

       {totalPages > 1 && (
        <div className="py-5 flex flex-col sm:flex-row items-center justify-between">
            <span className="text-xs xs:text-sm text-gray-900">
                Showing {Math.min(1 + (currentPage - 1) * itemsPerPage, filteredInformation.length)} to {Math.min(currentPage * itemsPerPage, filteredInformation.length)} of {filteredInformation.length} Entries
            </span>
            <div className="inline-flex mt-2 sm:mt-0">
                <button 
                  onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1}
                  className="text-sm bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-2 px-4 rounded-l disabled:opacity-50 disabled:cursor-not-allowed">
                    Prev
                </button>
                <button 
                  onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages}
                  className="text-sm bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-2 px-4 rounded-r disabled:opacity-50 disabled:cursor-not-allowed">
                    Next
                </button>
            </div>
        </div>
      )}

      {isModalOpen && currentInfo && (
        <InformationModal info={currentInfo} onSave={handleSave} onClose={handleCloseModal} />
      )}
    </div>
  );
};

interface InformationModalProps {
  info: Partial<Information>;
  onSave: (info: Partial<Information>) => void;
  onClose: () => void;
}

const InformationModal: React.FC<InformationModalProps> = ({ info, onSave, onClose }) => {
    const [formData, setFormData] = useState(info);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(formData);
    };
    
    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center">
            <div className="bg-white rounded-lg shadow-xl p-6 sm:p-8 w-full max-w-lg m-4 max-h-full overflow-y-auto">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-primary">{formData.id ? 'Edit Information' : 'Add New Information'}</h2>
                    <button onClick={onClose}><IconX className="h-6 w-6 text-gray-500 hover:text-gray-800"/></button>
                </div>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label htmlFor="title" className="block text-sm font-medium text-gray-700">Title</label>
                        <input type="text" name="title" id="title" value={formData.title || ''} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-highlight focus:border-highlight sm:text-sm" required />
                    </div>
                    <div>
                        <label htmlFor="category" className="block text-sm font-medium text-gray-700">Category</label>
                        <input type="text" name="category" id="category" value={formData.category || ''} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-highlight focus:border-highlight sm:text-sm" required />
                    </div>
                    <div>
                        <label htmlFor="content" className="block text-sm font-medium text-gray-700">Content</label>
                        <textarea name="content" id="content" value={formData.content || ''} onChange={handleChange} rows={4} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-highlight focus:border-highlight sm:text-sm" required />
                    </div>
                    <div className="flex justify-end space-x-3 pt-4">
                        <button type="button" onClick={onClose} className="bg-gray-200 text-gray-800 font-bold py-2 px-4 rounded-lg hover:bg-gray-300 transition-colors">Cancel</button>
                        <button type="submit" className="bg-highlight text-white font-bold py-2 px-4 rounded-lg hover:bg-teal-600 transition-colors">Save Information</button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default ManageInformation;