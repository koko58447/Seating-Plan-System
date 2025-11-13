
import React, { useEffect } from 'react';
import { useLocation, useNavigate, useParams, Link } from 'react-router-dom';
import { type Guest } from '../types';
import { IconChevronLeft, IconPrinter } from './icons';

// --- TYPES for this component ---
interface Seat {
  id: string;
  tableId: string;
  guestId: string | null;
}

interface Table {
  id: string;
  shape: 'round';
  name: string;
  x: number;
  y: number;
  width: number;
  height: number;
  seats: Seat[];
}

const FinalSeatingChartView: React.FC = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { eventId } = useParams();
    const { tables, guests, eventName } = location.state || {};

    useEffect(() => {
        if (!tables || !guests || !eventName) {
            alert('Chart data is missing. Please return to configuration.');
            navigate(`/set-seating-plan/${eventId}/configure`);
        }
    }, [tables, guests, eventName, eventId, navigate]);

    const getGuestById = (guestId: string | null): Guest | undefined => {
        return guests?.find((g: Guest) => g.id === guestId);
    };

    if (!location.state) return null;

    return (
        <div className="flex flex-col h-full bg-white rounded-2xl shadow-lg p-6">
            <div className="mb-4 flex justify-between items-center flex-wrap gap-4 print:hidden">
                <div>
                    <Link 
                        to={`/set-seating-plan/${eventId}/chart`} 
                        state={location.state} 
                        className="flex items-center text-sm font-medium text-light-text hover:text-highlight transition-colors"
                    >
                        <IconChevronLeft className="w-5 h-5 mr-1" />
                        Back to Arrangement
                    </Link>
                    <h1 className="text-3xl font-bold text-primary mt-2">Final Seating Chart: {eventName}</h1>
                </div>
                <button 
                    onClick={() => window.print()} 
                    className="flex items-center bg-highlight text-white font-bold py-2 px-4 rounded-lg hover:bg-teal-600 transition-colors"
                >
                    <IconPrinter className="h-5 w-5 mr-2" />
                    Print Chart
                </button>
            </div>

            <div className="flex-grow bg-gray-50 border border-gray-200 rounded-lg relative overflow-auto p-4" id="seating-chart-to-print">
                <style>{`
                    @media print {
                        body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
                        .print-container { padding: 0; }
                        .print-hidden { display: none; }
                        .print-chart-bg { background-color: white !important; border: none !important; }
                    }
                `}</style>
                {(tables as Table[]).map(table => (
                    <React.Fragment key={table.id}>
                        <div style={{ position: 'absolute', left: table.x, top: table.y, width: table.width, height: table.height, borderRadius: '50%', backgroundColor: '#4a5568', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.9rem', fontWeight: 'bold'}}>
                            {table.name}
                        </div>
                        {table.seats.map((seat, index) => {
                            const seatPos = getSeatPosition(index, table.seats.length, table.width, table.height);
                            const guest = getGuestById(seat.guestId);
                            return (
                                <div key={seat.id}
                                    style={{ position: 'absolute', left: table.x + seatPos.x, top: table.y + seatPos.y, width: 35, height: 35, borderRadius: '50%', backgroundColor: guest ? '#38b2ac' : '#e2e8f0', border: `2px solid ${guest ? '#38b2ac' : '#a0aec0'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: guest ? 'white' : '#4a5568', fontWeight: 'bold', fontSize: '0.75rem' }}
                                    title={guest ? guest.name : 'Empty seat'}
                                >
                                    {guest ? guest.name.split(' ').map(n => n[0]).join('') : ''}
                                </div>
                            );
                        })}
                    </React.Fragment>
                ))}
            </div>
        </div>
    );
};

const getSeatPosition = (index: number, totalSeats: number, tableWidth: number, tableHeight: number) => {
    const seatSize = 35;
    const angle = (index / totalSeats) * 2 * Math.PI;
    const radiusX = (tableWidth / 2) + (seatSize / 2) + 10;
    const radiusY = (tableHeight / 2) + (seatSize / 2) + 10;
    return {
        x: tableWidth / 2 + radiusX * Math.cos(angle) - seatSize / 2,
        y: tableHeight / 2 + radiusY * Math.sin(angle) - seatSize / 2,
    };
};

export default FinalSeatingChartView;
