

import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate, useParams, Link } from 'react-router-dom';
import { type Guest } from '../types';
import { IconChevronLeft, IconUsers } from './icons';

// --- TYPES for this component ---
interface TableWithGuests {
  id: string;
  name: string;
  guests: Guest[];
}

const GeneratedSeatingChart: React.FC = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { eventId } = useParams();
    const { guests, eventName, numberOfTables, guestsPerTable } = location.state || {};
    
    const [tables, setTables] = useState<TableWithGuests[]>([]);
    
    useEffect(() => {
        if (!guests || !numberOfTables || !guestsPerTable || guests.length === 0 || numberOfTables <= 0 || guestsPerTable <= 0) {
            alert('Configuration data is missing or incorrect. Please configure guests and tables first.');
            navigate(`/set-seating-plan/${eventId}/configure`);
            return;
        }

        const assignedTables = autoAssignGuests(guests, numberOfTables, guestsPerTable);
        setTables(assignedTables);

    }, [guests, numberOfTables, guestsPerTable, eventId, navigate]);

    const handleViewTable = (table: TableWithGuests) => {
        navigate(`/set-seating-plan/${eventId}/table/${table.id}`, {
            state: {
                ...location.state,
                table,
            }
        });
    };

    if (!location.state) return null;

    return (
        <div className="container mx-auto">
            <div className="mb-6">
                <Link to={`/set-seating-plan/${eventId}/configure`} state={location.state} className="flex items-center text-sm font-medium text-light-text hover:text-highlight transition-colors">
                    <IconChevronLeft className="w-5 h-5 mr-1" />
                    Back to Configuration
                </Link>
                <h1 className="text-3xl font-bold text-primary mt-2">Automated Seating Chart</h1>
                <p className="text-light-text">For: <span className="font-semibold">{eventName || 'Event'}</span></p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
                {tables.map(table => (
                    <div key={table.id} onClick={() => handleViewTable(table)} className="bg-white rounded-xl shadow-lg hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300 cursor-pointer text-center p-6 flex flex-col items-center justify-center min-h-[150px]">
                        <div className="p-4 rounded-full bg-highlight/10 mb-4">
                            <IconUsers className="h-8 w-8 text-highlight" />
                        </div>
                        <h2 className="text-xl font-bold text-primary">{table.name}</h2>
                        <p className="text-light-text">{table.guests.length} Guests</p>
                    </div>
                ))}
            </div>
        </div>
    );
};


// --- Helper Function ---
const autoAssignGuests = (guests: Guest[], tableCount: number, guestsPerTable: number): TableWithGuests[] => {
    const shuffledGuests = [...guests].sort(() => Math.random() - 0.5);
    const tables: TableWithGuests[] = [];
    let guestIndex = 0;

    for (let i = 0; i < tableCount; i++) {
        const tableGuests = [];
        // Only assign guests if there are any left to assign
        if (guestIndex < shuffledGuests.length) {
            const guestsForThisTable = shuffledGuests.slice(guestIndex, guestIndex + guestsPerTable);
            tableGuests.push(...guestsForThisTable);
            guestIndex += guestsForThisTable.length;
        }
        
        tables.push({
            id: `table-${i + 1}`,
            name: `Table ${i + 1}`,
            guests: tableGuests,
        });
    }

    return tables;
};

export default GeneratedSeatingChart;
