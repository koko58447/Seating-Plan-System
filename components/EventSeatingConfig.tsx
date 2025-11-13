

import React, { useState, useMemo, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { type Guest, type Event, Rank, Department, Category } from '../types';
import { IconChevronLeft, IconSearch, IconUsers, IconPlus, IconX, IconUser, IconStar, IconBriefcase, IconPhone, IconLocationMarker, IconChair, IconTag } from './icons';

// --- MOCK DATA ---
const initialEvents: Event[] = [
    { id: '1', name: 'Annual Tech Conference', date: '2024-10-26', location: 'Convention Center', status: 'Upcoming' },
    { id: '2', name: 'Summer Gala Dinner', date: '2024-08-15', location: 'Grand Ballroom', status: 'Upcoming' },
    { id: '4', name: 'Product Launch Event', date: '2025-01-10', location: 'San Francisco HQ', status: 'Upcoming' },
    { id: '5', name: 'Charity Run 2024', date: '2024-09-05', location: 'City Park', status: 'Upcoming' },
    { id: '9', name: 'Quarterly Review', date: '2024-09-30', location: 'Online', status: 'Upcoming' },
    { id: '10', name: 'UX Design Summit', date: '2024-11-15', location: 'Design Institute', status: 'Upcoming' },
];
const Categories: Category[] = [
    { id: '1', name: 'VIP' }, { id: '2', name: 'Staff' }, { id: '3', name: 'Family' },
    { id: '4', name: 'Press' }, { id: '5', name: 'Sponsor' },
];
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
const allMasterGuests: Guest[] = Array.from({ length: 50 }, (_, i) => ({
    id: `${i + 1}`, name: `Guest Name ${i + 1}`, rankId: `${(i % 5) + 1}`, departmentId: `${(i % 5) + 1}`,
    categoryId: Categories[i % Categories.length].id,
    phone: `09-1234567${i}`, address: `${i} Mockingbird Lane`,
    // FIX: Added missing registeredDate property.
    registeredDate: new Date(Date.now() - Math.floor(Math.random() * 30) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
}));


// Reusable Combobox Component
interface ComboboxProps {
    options: { id: string; name: string }[];
    value: string;
    onChange: (e: React.ChangeEvent<{ name: string; value: string }>) => void;
    name: string;
    placeholder: string;
    icon: React.ReactNode;
}

const Combobox: React.FC<ComboboxProps> = ({ options, value, onChange, name, placeholder, icon }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const wrapperRef = React.useRef<HTMLDivElement>(null);

    React.useEffect(() => {
        const selected = options.find(o => o.id === value);
        setSearchTerm(selected ? selected.name : '');
    }, [value, options]);

    React.useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
                setIsOpen(false);
                const selected = options.find(o => o.id === value);
                setSearchTerm(selected ? selected.name : '');
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [wrapperRef, value, options]);

    const filteredOptions = options.filter(option =>
        option.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleSelect = (option: { id: string, name: string }) => {
        setSearchTerm(option.name);
        setIsOpen(false);
        onChange({ target: { name, value: option.id } } as React.ChangeEvent<{ name: string; value: string }>);
    };

    return (
        <div className="relative" ref={wrapperRef}>
            {icon}
            <input
                type="text"
                placeholder={placeholder}
                value={searchTerm}
                onChange={(e) => {
                    setSearchTerm(e.target.value);
                    if (!isOpen) setIsOpen(true);
                     onChange({ target: { name, value: '' } } as React.ChangeEvent<{ name: string; value: string }>);
                }}
                onFocus={() => setIsOpen(true)}
                className="w-full bg-transparent border-0 border-b-2 border-gray-200 focus:border-highlight focus:ring-0 pl-10 py-2 transition"
                autoComplete="off"
            />
            {isOpen && (
                <ul className="absolute z-10 w-full mt-1 bg-white shadow-lg max-h-56 rounded-md py-1 text-base ring-1 ring-black ring-opacity-5 overflow-auto focus:outline-none sm:text-sm">
                    {filteredOptions.length > 0 ? (
                        filteredOptions.map(option => (
                            <li
                                key={option.id}
                                onClick={() => handleSelect(option)}
                                className="cursor-pointer select-none relative py-2 pl-3 pr-9 text-gray-900 hover:bg-teal-50"
                            >
                                <span className="block truncate">{option.name}</span>
                            </li>
                        ))
                    ) : (
                        <li className="cursor-default select-none relative py-2 pl-3 pr-9 text-gray-500">
                            No results found
                        </li>
                    )}
                </ul>
            )}
        </div>
    );
};


const EventSeatingConfig: React.FC = () => {
    const { eventId } = useParams<{ eventId: string }>();
    const navigate = useNavigate();

    const [event, setEvent] = useState<Event | null>(null);
    const [masterGuestList, setMasterGuestList] = useState<Guest[]>(allMasterGuests);
    const [eventGuests, setEventGuests] = useState<Guest[]>([]);
    const [guestSearch, setGuestSearch] = useState('');
    const [activeTab, setActiveTab] = useState<'existing' | 'new'>('existing');
    const [newGuest, setNewGuest] = useState<Partial<Guest>>({ name: '', rankId: '', departmentId: '', categoryId: '', phone: '', address: '' });
    const [numberOfTables, setNumberOfTables] = useState('');
    const [guestsPerTable, setGuestsPerTable] = useState('');

    const categoriesMap = useMemo(() => new Map(Categories.map(c => [c.id, c.name])), []);

    useEffect(() => {
        const foundEvent = initialEvents.find(e => e.id === eventId);
        if (foundEvent) {
            setEvent(foundEvent);
        } else {
            alert('Event not found!');
            navigate('/set-seating-plan');
        }
    }, [eventId, navigate]);
    
    const totalSeats = useMemo(() => Number(numberOfTables) * Number(guestsPerTable), [numberOfTables, guestsPerTable]);
    
    const isProceedEnabled = useMemo(() => {
        if (eventGuests.length === 0) return false;
        if (Number(numberOfTables) <= 0) return false;
        if (Number(guestsPerTable) <= 0) return false;
        if (totalSeats < eventGuests.length) return false;
        return true;
    }, [eventGuests.length, numberOfTables, guestsPerTable, totalSeats]);

    const availableGuests = useMemo(() => {
        const eventGuestIds = new Set(eventGuests.map(g => g.id));
        return masterGuestList.filter(g => 
            !eventGuestIds.has(g.id) && 
            g.name.toLowerCase().includes(guestSearch.toLowerCase())
        );
    }, [masterGuestList, eventGuests, guestSearch]);
    
    const groupedGuests = useMemo(() => {
        return eventGuests.reduce((acc, guest) => {
            const categoryId = guest.categoryId || 'uncategorized';
            if (!acc[categoryId]) {
                acc[categoryId] = [];
            }
            acc[categoryId].push(guest);
            return acc;
        }, {} as Record<string, Guest[]>);
    }, [eventGuests]);

    const handleAddGuest = (guestToAdd: Guest) => {
        setEventGuests(prev => [...prev, guestToAdd]);
    };

    const handleRemoveGuest = (guestToRemove: Guest) => {
        setEventGuests(prev => prev.filter(g => g.id !== guestToRemove.id));
    };

    const handleNewGuestChange = (e: React.ChangeEvent<{name: string, value: string}>) => {
        setNewGuest(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSaveNewGuest = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newGuest.name || !newGuest.rankId || !newGuest.departmentId || !newGuest.categoryId || !newGuest.phone || !newGuest.address) {
            alert("Please fill all fields, including selecting a valid Rank, Department and Category.");
            return;
        }
        const newGuestData: Guest = {
            id: `guest-${Date.now()}`,
            name: newGuest.name,
            rankId: newGuest.rankId,
            departmentId: newGuest.departmentId,
            categoryId: newGuest.categoryId,
            phone: newGuest.phone,
            address: newGuest.address,
            // FIX: Added missing registeredDate property.
            registeredDate: new Date().toISOString().split('T')[0],
        };
        setMasterGuestList(prev => [...prev, newGuestData]);
        setEventGuests(prev => [...prev, newGuestData]);
        setNewGuest({ name: '', rankId: '', departmentId: '', categoryId: '', phone: '', address: '' });
        setActiveTab('existing');
    };

    const handleProceed = () => {
        if (!isProceedEnabled) {
            alert("Please ensure guests are added and seating capacity is sufficient before proceeding.");
            return;
        }
        navigate(`/set-seating-plan/${eventId}/chart`, {
            state: {
                eventName: event?.name,
                guests: eventGuests,
                numberOfTables: Number(numberOfTables),
                guestsPerTable: Number(guestsPerTable),
            }
        });
    };

    if (!event) return <div className="p-8">Loading event details...</div>;

    return (
        <div className="container mx-auto">
            <div className="mb-6">
                <Link to="/set-seating-plan" className="flex items-center text-sm font-medium text-light-text hover:text-highlight transition-colors">
                    <IconChevronLeft className="w-5 h-5 mr-1" />
                    Back to Event Selection
                </Link>
                <h1 className="text-3xl font-bold text-primary mt-2">Configure Guests for: {event.name}</h1>
                <p className="text-light-text">Add guests and configure table settings for this event.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Left Panel: Guest Pool */}
                <div className="bg-white p-6 rounded-2xl shadow-lg flex flex-col min-h-[600px]">
                    <div className="border-b border-gray-200 mb-4">
                        <nav className="-mb-px flex space-x-6" aria-label="Tabs">
                           <button onClick={() => setActiveTab('existing')} className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'existing' ? 'border-highlight text-highlight' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>
                               Existing Guests
                           </button>
                           <button onClick={() => setActiveTab('new')} className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'new' ? 'border-highlight text-highlight' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>
                               Add New Guest
                           </button>
                        </nav>
                    </div>

                    {activeTab === 'existing' && (
                        <>
                            <div className="relative mb-4">
                                <IconSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"/>
                                <input type="text" placeholder="Search available guests..." value={guestSearch} onChange={e => setGuestSearch(e.target.value)} className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg"/>
                            </div>
                            <div className="flex-grow overflow-y-auto pr-2 -mr-2 space-y-2">
                                {availableGuests.map(guest => (
                                    <div key={guest.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-teal-50 transition-colors">
                                        <span className="text-gray-800 font-medium">{guest.name}</span>
                                        <button onClick={() => handleAddGuest(guest)} className="p-1.5 rounded-full text-highlight bg-highlight/10 hover:bg-highlight/20" aria-label={`Add ${guest.name}`}>
                                            <IconPlus className="w-5 h-5" />
                                        </button>
                                    </div>
                                ))}
                                {availableGuests.length === 0 && <p className="text-center text-gray-500 py-4">No available guests found.</p>}
                            </div>
                        </>
                    )}

                    {activeTab === 'new' && (
                         <form onSubmit={handleSaveNewGuest} className="space-y-6 animate-fade-in-down pt-2">
                            <div className="relative">
                                <IconUser className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"/>
                                <input type="text" name="name" placeholder="Guest Name" value={newGuest.name || ''} onChange={handleNewGuestChange} className="w-full bg-transparent border-0 border-b-2 border-gray-200 focus:border-highlight focus:ring-0 pl-10 py-2 transition" required />
                            </div>
                            
                            <Combobox
                                name="rankId"
                                value={newGuest.rankId || ''}
                                onChange={handleNewGuestChange}
                                options={Ranks}
                                placeholder="Search and select a Rank"
                                icon={<IconStar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"/>}
                            />
                            
                            <Combobox
                                name="departmentId"
                                value={newGuest.departmentId || ''}
                                onChange={handleNewGuestChange}
                                options={Departments}
                                placeholder="Search and select a Department"
                                icon={<IconBriefcase className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"/>}
                            />
                            
                            <Combobox
                                name="categoryId"
                                value={newGuest.categoryId || ''}
                                onChange={handleNewGuestChange}
                                options={Categories}
                                placeholder="Search and select a Category"
                                icon={<IconTag className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"/>}
                            />

                            <div className="relative">
                                <IconPhone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"/>
                                <input type="tel" name="phone" placeholder="Phone Number" value={newGuest.phone || ''} onChange={handleNewGuestChange} className="w-full bg-transparent border-0 border-b-2 border-gray-200 focus:border-highlight focus:ring-0 pl-10 py-2 transition" required />
                            </div>

                            <div className="relative">
                                <IconLocationMarker className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"/>
                                <input type="text" name="address" placeholder="Address" value={newGuest.address || ''} onChange={handleNewGuestChange} className="w-full bg-transparent border-0 border-b-2 border-gray-200 focus:border-highlight focus:ring-0 pl-10 py-2 transition" required />
                            </div>
                            
                            <button type="submit" className="w-full bg-highlight text-white font-bold py-3 px-4 rounded-lg hover:bg-teal-600 transition-colors mt-4">Save & Add Guest</button>
                        </form>
                    )}
                </div>

                {/* Right Section */}
                <div className="flex flex-col gap-8">
                    {/* Event Attendees Card */}
                    <div className="bg-white p-6 rounded-2xl shadow-lg flex flex-col">
                        <div className="flex items-center justify-between mb-4 border-b pb-4">
                            <h2 className="text-2xl font-semibold text-primary flex items-center"><IconUsers className="w-6 h-6 mr-3 text-highlight"/>Event Attendees</h2>
                            <span className="font-bold text-lg text-highlight bg-highlight/10 px-3 py-1 rounded-full">{eventGuests.length}</span>
                        </div>
                        <div className="flex-grow overflow-y-auto pr-2 -mr-2 space-y-4 h-64">
                             {Object.keys(groupedGuests).length > 0 ? (
                                Object.entries(groupedGuests).map(([categoryId, guestsInCategory]) => (
                                    <div key={categoryId} className="animate-fade-in-down">
                                        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2 px-3">{categoriesMap.get(categoryId) || 'Uncategorized'}</h3>
                                        <div className="space-y-2">
                                            {guestsInCategory.map(guest => (
                                                <div key={guest.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                                    <span className="text-gray-800 font-medium">{guest.name}</span>
                                                    <button onClick={() => handleRemoveGuest(guest)} className="p-1.5 rounded-full text-red-600 bg-red-100 hover:bg-red-200" aria-label={`Remove ${guest.name}`}>
                                                        <IconX className="w-5 h-5" />
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <p className="text-center text-gray-500 py-4">No guests added to this event yet.</p>
                            )}
                        </div>
                    </div>

                    {/* Seating Configuration Card */}
                    <div className="bg-white p-6 rounded-2xl shadow-lg">
                        <h2 className="text-2xl font-semibold text-primary flex items-center mb-4"><IconChair className="w-6 h-6 mr-3 text-highlight"/>Seating Configuration</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="num-tables" className="block text-sm font-medium text-gray-700">Number of Tables</label>
                                <input type="number" id="num-tables" name="num-tables" min="1" value={numberOfTables} onChange={(e) => setNumberOfTables(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-highlight focus:border-highlight" />
                            </div>
                            <div>
                                <label htmlFor="guests-per-table" className="block text-sm font-medium text-gray-700">Guests per Table</label>
                                <input type="number" id="guests-per-table" name="guests-per-table" min="1" value={guestsPerTable} onChange={(e) => setGuestsPerTable(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-highlight focus:border-highlight" />
                            </div>
                        </div>
                        {(Number(numberOfTables) > 0 || Number(guestsPerTable) > 0 || eventGuests.length > 0) && (
                            <div className={`mt-4 p-3 rounded-md text-sm ${totalSeats >= eventGuests.length && eventGuests.length > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                {eventGuests.length === 0 && "Please add guests to the event."}
                                {eventGuests.length > 0 && `Total seats: ${totalSeats}. Guests to seat: ${eventGuests.length}.`}
                                {eventGuests.length > 0 && totalSeats < eventGuests.length && ` You need at least ${eventGuests.length - totalSeats} more seat(s).`}
                            </div>
                        )}
                    </div>
                    
                    <button onClick={handleProceed} className="w-full bg-primary text-white font-bold py-3 px-4 rounded-lg hover:bg-secondary transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed" disabled={!isProceedEnabled}>
                        Proceed to Seating Arrangement
                    </button>
                </div>
            </div>
        </div>
    );
};

export default EventSeatingConfig;