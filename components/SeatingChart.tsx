import React, { useState } from 'react';

// --- MOCK DATA ---
interface Guest {
  id: string;
  name: string;
}

interface Seat {
  id: string;
  tableId: string;
  guestId: string | null;
}

interface Table {
  id: string;
  shape: 'round' | 'rectangle';
  name: string;
  x: number;
  y: number;
  width: number;
  height: number;
  seats: Seat[];
}

const initialGuests: Guest[] = Array.from({ length: 25 }, (_, i) => ({ id: `g${i + 1}`, name: `Guest ${i + 1}` }));

const initialTables: Table[] = [
  { 
    id: 't1', shape: 'round', name: 'VIP Table', x: 100, y: 150, width: 120, height: 120, 
    seats: Array.from({ length: 8 }, (_, i) => ({ id: `t1s${i}`, tableId: 't1', guestId: null }))
  },
  { 
    id: 't2', shape: 'rectangle', name: 'Family Table', x: 350, y: 80, width: 200, height: 100,
    seats: Array.from({ length: 6 }, (_, i) => ({ id: `t2s${i}`, tableId: 't2', guestId: null }))
  },
  { 
    id: 't3', shape: 'rectangle', name: 'Friends Table', x: 350, y: 220, width: 200, height: 100,
    seats: Array.from({ length: 6 }, (_, i) => ({ id: `t3s${i}`, tableId: 't3', guestId: null }))
  },
];

const SeatingChart: React.FC = () => {
  const [tables, setTables] = useState<Table[]>(initialTables);
  const [guests, setGuests] = useState<Guest[]>(initialGuests);

  const handleDragStart = (e: React.DragEvent<HTMLDivElement>, guestId: string) => {
    e.dataTransfer.setData('guestId', guestId);
  };
  
  const handleDrop = (e: React.DragEvent<HTMLDivElement>, seat: Seat) => {
    e.preventDefault();
    const guestId = e.dataTransfer.getData('guestId');
    if (!guestId || seat.guestId) return; // Don't drop on an occupied seat

    // Unassign from any previous seat
    const newTables = tables.map(t => ({
      ...t,
      seats: t.seats.map(s => s.guestId === guestId ? { ...s, guestId: null } : s)
    }));
    
    // Assign to new seat
    setTables(
      newTables.map(t => t.id === seat.tableId
        ? { ...t, seats: t.seats.map(s => s.id === seat.id ? { ...s, guestId: guestId } : s) }
        : t
      )
    );
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const unassignGuest = (seatId: string, tableId: string) => {
     setTables(
      tables.map(t => t.id === tableId
        ? { ...t, seats: t.seats.map(s => s.id === seatId ? { ...s, guestId: null } : s) }
        : t
      )
    );
  };

  const assignedGuestIds = new Set(tables.flatMap(t => t.seats.map(s => s.guestId)).filter(Boolean));
  const unassignedGuests = guests.filter(g => !assignedGuestIds.has(g.id));

  const getGuestById = (guestId: string | null) => guests.find(g => g.id === guestId);

  return (
    <div className="flex flex-col md:flex-row h-full gap-6">
      <h1 className="text-3xl font-bold text-primary md:hidden mb-4">Seating Chart</h1>

      {/* Seating Area */}
      <div className="flex-grow bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg relative overflow-hidden order-2 md:order-1 h-[60vh] md:h-auto">
        {tables.map(table => (
          <React.Fragment key={table.id}>
            <div
              style={{
                position: 'absolute', left: table.x, top: table.y,
                width: table.width, height: table.height,
                borderRadius: table.shape === 'round' ? '50%' : '0.25rem',
                backgroundColor: 'rgba(74, 85, 104, 0.8)', color: 'white',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '0.9rem', fontWeight: 'bold'
              }}
            >
              {table.name}
            </div>
            {table.seats.map((seat, index) => {
              const seatPos = getSeatPosition(table.shape, index, table.seats.length, table.width, table.height);
              const guest = getGuestById(seat.guestId);
              return (
                <div
                  key={seat.id}
                  onDrop={(e) => handleDrop(e, seat)}
                  onDragOver={handleDragOver}
                  onClick={() => guest && unassignGuest(seat.id, table.id)}
                  style={{
                    position: 'absolute',
                    left: table.x + seatPos.x,
                    top: table.y + seatPos.y,
                    width: 35, height: 35,
                    borderRadius: '50%',
                    backgroundColor: guest ? '#38b2ac' : 'white',
                    border: `2px solid ${guest ? '#38b2ac' : '#4a5568'}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: guest ? 'white' : '#4a5568',
                    cursor: guest ? 'pointer' : 'default',
                    fontWeight: 'bold',
                    fontSize: '0.75rem',
                    transition: 'all 0.2s ease',
                  }}
                  title={guest ? `Click to unassign ${guest.name}` : 'Empty seat'}
                >
                  {guest ? guest.name.split(' ').map(n => n[0]).join('') : '?'}
                </div>
              );
            })}
          </React.Fragment>
        ))}
      </div>

      {/* Guest List */}
      <div className="w-full md:w-72 bg-white rounded-lg shadow-lg p-4 flex flex-col order-1 md:order-2">
        <h2 className="text-xl font-bold text-primary mb-4 border-b pb-2">Guest List</h2>
        <p className="text-sm text-gray-600 mb-4">{assignedGuestIds.size} of {guests.length} guests seated.</p>
        <div className="overflow-y-auto">
            <h3 className="text-lg font-semibold text-gray-700 mb-2">Unassigned</h3>
            <div className="space-y-2">
              {unassignedGuests.length > 0 ? unassignedGuests.map(guest => (
                <div
                  key={guest.id}
                  draggable
                  onDragStart={(e) => handleDragStart(e, guest.id)}
                  className="p-2 bg-gray-50 border rounded-md cursor-grab active:cursor-grabbing hover:bg-teal-50"
                >
                  {guest.name}
                </div>
              )) : <p className="text-sm text-gray-500 italic">All guests are seated.</p>}
            </div>
        </div>
      </div>
    </div>
  );
};


// Helper function to calculate seat positions around a table
const getSeatPosition = (shape: 'round' | 'rectangle', index: number, totalSeats: number, tableWidth: number, tableHeight: number) => {
    const seatSize = 35;
    if (shape === 'round') {
        const angle = (index / totalSeats) * 2 * Math.PI;
        const radiusX = (tableWidth / 2) + (seatSize / 2) + 10;
        const radiusY = (tableHeight / 2) + (seatSize / 2) + 10;
        return {
            x: tableWidth / 2 + radiusX * Math.cos(angle) - seatSize / 2,
            y: tableHeight / 2 + radiusY * Math.sin(angle) - seatSize / 2,
        };
    } else { // rectangle
        const seatsPerSide = Math.ceil(totalSeats / 4);
        const longSideSeats = Math.ceil(totalSeats/2) - 2;
        const topSeats = Math.ceil(longSideSeats/2);
        const bottomSeats = longSideSeats - topSeats;

        // Top edge
        if (index < topSeats) {
            return { x: (tableWidth / (topSeats + 1)) * (index + 1) - seatSize/2, y: -seatSize - 5 };
        }
        // Right edge
        if (index === topSeats) {
            return { x: tableWidth + 5, y: tableHeight/2 - seatSize/2 };
        }
        // Bottom edge
        if (index > topSeats && index <= topSeats + bottomSeats) {
            return { x: (tableWidth / (bottomSeats + 1)) * (index - topSeats) - seatSize/2, y: tableHeight + 5 };
        }
        // Left edge
        if(index === topSeats + bottomSeats + 1){
            return { x: -seatSize - 5, y: tableHeight/2 - seatSize/2 };
        }
    }
    return { x: 0, y: 0 }; // Fallback
};

export default SeatingChart;
