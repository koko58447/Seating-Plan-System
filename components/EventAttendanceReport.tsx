
import React, { useState, useMemo, useEffect } from 'react';
import { useLocation, useNavigate, useParams, Link } from 'react-router-dom';
import { type Event, type Guest, type Rank, type Category, type Department } from '../types';
import { IconChevronLeft, IconFileExcel, IconFilePdf, IconSearch, IconUsers, IconChair } from './icons';

// --- MOCK DATA ---
const initialCategories: Category[] = [
    { id: '1', name: 'VIP' }, { id: '2', name: 'Staff' }, { id: '3', name: 'Family' },
];
// FIX: Added missing seniority property to conform to the Rank type.
const initialRanks: Rank[] = [
    { id: '1', name: 'CEO', seniority: 1 }, { id: '2', name: 'Manager', seniority: 2 }, { id: '3', name: 'Employee', seniority: 3 },
];
// FIX: Added missing seniority property to conform to the Department type.
const initialDepartments: Department[] = [
    { id: '1', name: 'Executive', seniority: 1 }, { id: '2', name: 'Marketing', seniority: 2 }, { id: '3', name: 'Engineering', seniority: 3 },
];
const allGuests: Guest[] = Array.from({ length: 50 }, (_, i) => ({
    id: `${i + 1}`, name: `Attendee ${i + 1}`, rankId: initialRanks[i % initialRanks.length].id,
    departmentId: initialDepartments[i % initialDepartments.length].id, categoryId: initialCategories[i % initialCategories.length].id,
    phone: `555-010${i}`, address: `${i} Report St`, registeredDate: '2024-01-01'
}));

// --- TYPES ---
interface Attendee extends Guest {
    tableId: string;
    tableName: string;
}
interface SeatingTable {
    id: string;
    name: string;
    guests: Guest[];
}

// --- HELPER to generate mock assignments ---
const generateMockSeating = (event: Event): { attendees: Attendee[], tables: SeatingTable[] } => {
    const tables: SeatingTable[] = Array.from({ length: 5 }, (_, i) => ({
        id: `t${i + 1}`, name: `Table ${i + 1}`, guests: []
    }));
    const attendees: Attendee[] = [];
    const eventGuests = allGuests.slice(0, 35 + (parseInt(event.id) % 15)); // 35-49 guests

    eventGuests.forEach((guest, index) => {
        const tableIndex = index % tables.length;
        tables[tableIndex].guests.push(guest);
        attendees.push({
            ...guest,
            tableId: tables[tableIndex].id,
            tableName: tables[tableIndex].name,
        });
    });
    return { attendees, tables };
};


const EventAttendanceReport: React.FC = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { eventId } = useParams<{ eventId: string }>();
    const { event } = location.state || {};

    const [attendees, setAttendees] = useState<Attendee[]>([]);
    const [seatingTables, setSeatingTables] = useState<SeatingTable[]>([]);
    const [searchTerm, setSearchTerm] = useState('');

    const ranksMap = useMemo(() => new Map(initialRanks.map(r => [r.id, r.name])), []);
    const categoriesMap = useMemo(() => new Map(initialCategories.map(c => [c.id, c.name])), []);

    useEffect(() => {
        if (!event) {
            alert('Event data not found. Returning to reports.');
            navigate('/reports/event-report');
            return;
        }
        const { attendees, tables } = generateMockSeating(event);
        setAttendees(attendees);
        setSeatingTables(tables);
    }, [event, navigate]);

    const filteredAttendees = useMemo(() =>
        attendees.filter(a =>
            a.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            a.tableName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            ranksMap.get(a.rankId)?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            categoriesMap.get(a.categoryId)?.toLowerCase().includes(searchTerm.toLowerCase())
        ), [attendees, searchTerm, ranksMap, categoriesMap]);

    if (!event) return null;

    return (
        <div className="container mx-auto">
            {/* Header */}
            <div className="mb-6">
                <Link to="/reports/event-report" className="flex items-center text-sm font-medium text-light-text hover:text-highlight transition-colors">
                    <IconChevronLeft className="w-5 h-5 mr-1" />
                    Back to Event Reports
                </Link>
                <div className="flex justify-between items-center flex-wrap gap-4 mt-2">
                    <div>
                        <h1 className="text-3xl font-bold text-primary">Attendance Report: {event.name}</h1>
                        <p className="text-light-text">{new Date(event.date).toLocaleDateString()} at {event.location}</p>
                    </div>
                    <div className="flex items-center space-x-2">
                        <button className="flex items-center bg-green-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-green-700 transition-colors shadow">
                            <IconFileExcel className="h-5 w-5 mr-2"/> Excel
                        </button>
                        <button className="flex items-center bg-red-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-red-700 transition-colors shadow">
                            <IconFilePdf className="h-5 w-5 mr-2"/> PDF
                        </button>
                    </div>
                </div>
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                {/* Attendee Table */}
                <div className="lg:col-span-3 bg-white p-6 rounded-2xl shadow-lg">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-xl font-bold text-primary flex items-center"><IconUsers className="mr-2"/>Attendees List</h2>
                        <div className="relative w-full sm:w-60">
                            <IconSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"/>
                            <input type="text" placeholder="Search attendees..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg"/>
                        </div>
                    </div>
                    <div className="overflow-x-auto max-h-[60vh]">
                        <table className="min-w-full leading-normal">
                           <thead>
                                <tr>
                                    <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Name</th>
                                    <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Category</th>
                                    <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Rank</th>
                                    <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Table</th>
                                </tr>
                           </thead>
                           <tbody>
                                {filteredAttendees.map(attendee => (
                                    <tr key={attendee.id} className="hover:bg-gray-50">
                                        <td className="px-5 py-4 border-b border-gray-200 text-sm">{attendee.name}</td>
                                        <td className="px-5 py-4 border-b border-gray-200 text-sm">{categoriesMap.get(attendee.categoryId)}</td>
                                        <td className="px-5 py-4 border-b border-gray-200 text-sm">{ranksMap.get(attendee.rankId)}</td>
                                        <td className="px-5 py-4 border-b border-gray-200 text-sm">{attendee.tableName}</td>
                                    </tr>
                                ))}
                           </tbody>
                        </table>
                        {filteredAttendees.length === 0 && <p className="text-center text-gray-500 py-8">No attendees found.</p>}
                    </div>
                </div>

                {/* Seating Plan Chart */}
                <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-lg">
                    <h2 className="text-xl font-bold text-primary mb-4 flex items-center"><IconChair className="mr-2"/>Seating Floor Plan</h2>
                    <div className="bg-gray-100 rounded-lg p-4 h-[60vh] relative overflow-auto">
                        {seatingTables.map((table, index) => (
                             <div key={table.id}
                                className="absolute bg-secondary text-white rounded-full w-24 h-24 flex flex-col items-center justify-center p-2 text-center"
                                style={{
                                    top: `${10 + (index % 4) * 28}%`,
                                    left: `${15 + Math.floor(index / 4) * 40}%`,
                                }}
                             >
                                <span className="font-bold text-sm truncate">{table.name}</span>
                                <span className="text-xs">{table.guests.length} Guests</span>
                             </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EventAttendanceReport;