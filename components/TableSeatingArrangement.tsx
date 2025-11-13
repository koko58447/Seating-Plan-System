

import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate, useParams, Link } from 'react-router-dom';
import { type Guest } from '../types';
import { IconChevronLeft } from './icons';

// --- TYPES for this component ---
interface Seat {
  id: string;
  guest: Guest | null;
}

const TableSeatingArrangement: React.FC = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { eventId } = useParams();
    const { table, eventName, guestsPerTable } = location.state || {};

    const [seats, setSeats] = useState<Seat[]>([]);
    const [unassignedGuests, setUnassignedGuests] = useState<Guest[]>([]);

    useEffect(() => {
        if (!table || !table.guests || !guestsPerTable) {
            alert('Table data is missing. Returning to chart overview.');
            navigate(`/set-seating-plan/${eventId}/chart`, { state: location.state });
            return;
        }
        setSeats(Array.from({ length: guestsPerTable }, (_, i) => ({ id: `${table.id}-seat-${i}`, guest: null })));
        setUnassignedGuests(table.guests);
    }, [table, guestsPerTable, eventId, navigate, location.state]);

    const handleDragStart = (e: React.DragEvent, guest: Guest, source: 'list' | 'seat', seatId?: string) => {
        e.dataTransfer.setData('guest', JSON.stringify(guest));
        e.dataTransfer.setData('source', source);
        if (seatId) {
            e.dataTransfer.setData('seatId', seatId);
        }
    };

    const handleDrop = (e: React.DragEvent, targetSeat: Seat) => {
        e.preventDefault();
        const guestData = e.dataTransfer.getData('guest');
        if (!guestData) return;

        const guest = JSON.parse(guestData) as Guest;
        const source = e.dataTransfer.getData('source');
        const sourceSeatId = e.dataTransfer.getData('seatId');

        // Prevent dropping onto an occupied seat, unless swapping
        if (targetSeat.guest && source !== 'seat') return;
        
        let newSeats = [...seats];
        let newUnassignedGuests = [...unassignedGuests];

        // If guest is already seated, clear the source seat
        if (source === 'seat') {
            const sourceSeatIndex = newSeats.findIndex(s => s.id === sourceSeatId);
            if (sourceSeatIndex !== -1) {
                newSeats[sourceSeatIndex] = { ...newSeats[sourceSeatIndex], guest: null };
            }
        } else { // Remove from unassigned list
            newUnassignedGuests = newUnassignedGuests.filter(g => g.id !== guest.id);
        }

        const targetSeatIndex = newSeats.findIndex(s => s.id === targetSeat.id);
        
        // Handle swap
        if (targetSeat.guest) {
             const guestToSwap = targetSeat.guest;
             if(source === 'seat') {
                const sourceSeatIndex = newSeats.findIndex(s => s.id === sourceSeatId);
                if(sourceSeatIndex !== -1) newSeats[sourceSeatIndex] = { ...newSeats[sourceSeatIndex], guest: guestToSwap };
             } else {
                 newUnassignedGuests.push(guestToSwap);
             }
        }
        
        // Assign to target seat
        newSeats[targetSeatIndex] = { ...newSeats[targetSeatIndex], guest };
        
        setSeats(newSeats);
        setUnassignedGuests(newUnassignedGuests);
    };

    const handleUnassign = (seatId: string) => {
        const seatIndex = seats.findIndex(s => s.id === seatId);
        if (seatIndex === -1 || !seats[seatIndex].guest) return;

        const guestToUnassign = seats[seatIndex].guest!;
        const newSeats = [...seats];
        newSeats[seatIndex] = { ...newSeats[seatIndex], guest: null };

        setSeats(newSeats);
        setUnassignedGuests(prev => [...prev, guestToUnassign]);
    };

    if (!table) return null;

    return (
        <div className="flex flex-col h-full">
            <div className="mb-4">
                <Link to={`/set-seating-plan/${eventId}/chart`} state={location.state} className="flex items-center text-sm font-medium text-light-text hover:text-highlight transition-colors">
                    <IconChevronLeft className="w-5 h-5 mr-1" />
                    Back to Chart Overview
                </Link>
                <h1 className="text-3xl font-bold text-primary mt-2">Arrange Seats for {table.name}</h1>
                <p className="text-light-text">Event: {eventName}</p>
            </div>

            <div className="flex flex-col md:flex-row flex-grow gap-6">
                {/* Visual Chart */}
                <div className="flex-grow bg-white rounded-2xl shadow-lg p-6 flex items-center justify-center relative min-h-[500px]">
                    <div className="relative w-72 h-72">
                        <div className="absolute inset-0 bg-secondary rounded-full flex items-center justify-center">
                            <span className="text-white font-bold text-xl">{table.name}</span>
                        </div>
                        {seats.map((seat, index) => {
                            const { x, y } = getSeatPosition(index, seats.length, 144); // 144 is radius
                            const guest = seat.guest;
                            return (
                                <div key={seat.id}
                                    style={{ transform: `translate(${x}px, ${y}px)` }}
                                    className="absolute top-1/2 left-1/2 -mt-6 -ml-6"
                                >
                                    <div
                                        onDrop={e => handleDrop(e, seat)}
                                        onDragOver={e => e.preventDefault()}
                                        onDragStart={e => guest && handleDragStart(e, guest, 'seat', seat.id)}
                                        onClick={() => guest && handleUnassign(seat.id)}
                                        draggable={!!guest}
                                        className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-200
                                        ${guest ? 'bg-highlight text-white cursor-pointer hover:ring-2 hover:ring-red-400' : 'bg-gray-200 border-2 border-dashed border-gray-400'}`}
                                        title={guest ? `Seated: ${guest.name}. Click to unassign.` : 'Empty seat. Drag a guest here.'}
                                    >
                                        {guest ? guest.name.split(' ').map(n => n[0]).join('') : ''}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Guest List Panel */}
                <div className="w-full md:w-80 bg-white rounded-2xl shadow-lg p-6 flex flex-col">
                    <h2 className="text-xl font-bold text-primary mb-4 border-b pb-2">Unassigned Guests</h2>
                    <div className="overflow-y-auto flex-grow pr-2 space-y-2">
                        {unassignedGuests.length > 0 ? unassignedGuests.map(guest => (
                            <div key={guest.id}
                                draggable
                                onDragStart={e => handleDragStart(e, guest, 'list')}
                                className="p-3 bg-gray-50 border rounded-md cursor-grab active:cursor-grabbing hover:bg-teal-50 hover:border-highlight transition-colors"
                            >
                                {guest.name}
                            </div>
                        )) : (
                           <p className="text-sm text-gray-500 italic text-center mt-4">All guests for this table are seated.</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

// Helper to position seats in a circle
const getSeatPosition = (index: number, totalSeats: number, radius: number) => {
    const angle = (index / totalSeats) * 2 * Math.PI - (Math.PI / 2); // Start from top
    return {
        x: radius * Math.cos(angle),
        y: radius * Math.sin(angle),
    };
};

export default TableSeatingArrangement;
