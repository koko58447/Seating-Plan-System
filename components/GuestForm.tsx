


import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { type Guest, type Rank, type Department, type Category } from '../types';
import { IconChevronLeft } from './icons';
import Combobox from './Combobox';

// Mock data - in a real app, this would come from an API
const Ranks: Rank[] = [
  { id: '1', name: 'Super Admin', seniority: 1 }, { id: '2', name: 'Admin', seniority: 2 },
  { id: '3', name: 'Event Manager', seniority: 3 }, { id: '4', name: 'Staff', seniority: 4 },
  { id: '5',name: 'Viewer', seniority: 5 },
];
const Departments: Department[] = [
  { id: '1', name: 'Human Resources', seniority: 1 }, { id: '2', name: 'Engineering', seniority: 2 },
  { id: '3', name: 'Marketing', seniority: 3 }, { id: '4', name: 'Sales', seniority: 4 },
  { id: '5', name: 'Support', seniority: 5 },
];
const Categories: Category[] = [
  { id: '1', name: 'VIP' }, { id: '2', name: 'Staff' }, { id: '3', name: 'Family' },
  { id: '4', name: 'Press' }, { id: '5', name: 'Sponsor' },
];
// Mock guest data for editing
const existingGuests: Guest[] = Array.from({ length: 18 }, (_, i) => ({
    id: `${i + 1}`,
    name: `Guest Name ${i + 1}`,
    rankId: Ranks[i % Ranks.length].id,
    departmentId: Departments[i % Departments.length].id,
    categoryId: Categories[i % Categories.length].id,
    phone: `09-${String(Math.floor(Math.random() * 999999999)).padStart(9, '0')}`,
    address: `${123 + i} Main St, Anytown, USA`,
    registeredDate: new Date().toISOString().split('T')[0],
}));

const GuestForm: React.FC = () => {
    const { guestId } = useParams<{ guestId?: string }>();
    const navigate = useNavigate();
    const isEditMode = Boolean(guestId);

    const [formData, setFormData] = useState<Partial<Guest>>({
        name: '',
        rankId: '',
        departmentId: '',
        categoryId: '',
        phone: '',
        address: ''
    });

    useEffect(() => {
        if (isEditMode) {
            const guestToEdit = existingGuests.find(g => g.id === guestId);
            if (guestToEdit) {
                setFormData(guestToEdit);
            } else {
                // Handle case where guest is not found
                alert('Guest not found!');
                navigate('/create-event/guest-list');
            }
        }
    }, [guestId, isEditMode, navigate]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement | {name: string, value: string}>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // In a real app, you would make an API call here to save the data
        console.log('Saving guest:', formData);
        alert(`Guest "${formData.name}" has been saved successfully!`);
        navigate('/create-event/guest-list');
    };

    const inputClass = "mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-highlight focus:border-highlight sm:text-sm";

    return (
        <div className="container mx-auto p-2 sm:p-0">
            <div className="max-w-3xl mx-auto">
                <div className="mb-6">
                    <Link to="/create-event/guest-list" className="flex items-center text-sm font-medium text-light-text hover:text-highlight transition-colors">
                        <IconChevronLeft className="w-5 h-5 mr-1" />
                        Back to Guest List
                    </Link>
                </div>

                <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg">
                    <h1 className="text-3xl font-bold text-primary mb-6 border-b pb-4">
                        {isEditMode ? 'Edit Guest' : 'Add New Guest'}
                    </h1>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-gray-700">Guest Name</label>
                            <input type="text" name="name" id="name" value={formData.name} onChange={handleChange} className={inputClass} required />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label htmlFor="rankId" className="block text-sm font-medium text-gray-700">Rank</label>
                                <Combobox
                                    id="rankId"
                                    name="rankId"
                                    value={formData.rankId || ''}
                                    onChange={handleChange}
                                    options={Ranks}
                                    placeholder="Select or search for a rank"
                                />
                            </div>
                            <div>
                                <label htmlFor="departmentId" className="block text-sm font-medium text-gray-700">Department</label>
                                <Combobox
                                    id="departmentId"
                                    name="departmentId"
                                    value={formData.departmentId || ''}
                                    onChange={handleChange}
                                    options={Departments}
                                    placeholder="Select or search for a department"
                                />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="categoryId" className="block text-sm font-medium text-gray-700">Category</label>
                            <Combobox
                                id="categoryId"
                                name="categoryId"
                                value={formData.categoryId || ''}
                                onChange={handleChange}
                                options={Categories}
                                placeholder="Select or search for a category"
                            />
                        </div>
                        
                        <div>
                            <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Phone Number</label>
                            <input type="tel" name="phone" id="phone" value={formData.phone} onChange={handleChange} className={inputClass} required />
                        </div>

                        <div>
                            <label htmlFor="address" className="block text-sm font-medium text-gray-700">Address</label>
                            <textarea name="address" id="address" value={formData.address} onChange={handleChange} rows={3} className={inputClass} required />
                        </div>

                        <div className="flex justify-end space-x-3 pt-4">
                            <button type="button" onClick={() => navigate('/create-event/guest-list')} className="bg-gray-200 text-gray-800 font-bold py-2 px-4 rounded-lg hover:bg-gray-300 transition-colors">
                                Cancel
                            </button>
                            <button type="submit" className="bg-highlight text-white font-bold py-2 px-4 rounded-lg hover:bg-teal-600 transition-colors">
                                Save Guest
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default GuestForm;