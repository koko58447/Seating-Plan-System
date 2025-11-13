
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { type Event } from '../types';
import { IconEvent, IconChevronRight } from './icons';

// Mock data, same as in ManageEvent.tsx
const initialEvents: Event[] = [
  { id: '1', name: 'Annual Tech Conference', date: '2024-10-26', location: 'Convention Center', status: 'Upcoming' },
  { id: '2', name: 'Summer Gala Dinner', date: '2024-08-15', location: 'Grand Ballroom', status: 'Upcoming' },
  { id: '3', name: 'Marketing Workshop', date: '2024-05-20', location: 'Online', status: 'Past' },
  { id: '4', name: 'Product Launch Event', date: '2025-01-10', location: 'San Francisco HQ', status: 'Upcoming' },
  { id: '5', name: 'Charity Run 2024', date: '2024-09-05', location: 'City Park', status: 'Upcoming' },
  { id: '6', name: 'Developer Meetup', date: '2024-07-22', location: 'Co-working Space', status: 'Past' },
  { id: '7', name: 'Holiday Party', date: '2023-12-22', location: 'Office Building', status: 'Past' },
  { id: '8', name: 'Team Building Offsite', date: '2024-06-12', location: 'Mountain Resort', status: 'Cancelled' },
  { id: '9', name: 'Quarterly Review', date: '2024-09-30', location: 'Online', status: 'Upcoming' },
  { id: '10', name: 'UX Design Summit', date: '2024-11-15', location: 'Design Institute', status: 'Upcoming' },
];

const SetSeatingPlan: React.FC = () => {
    const navigate = useNavigate();
    const upcomingEvents = initialEvents.filter(e => e.status === 'Upcoming');

    const handleEventSelect = (eventId: string) => {
        navigate(`/set-seating-plan/${eventId}/configure`);
    };

    return (
        <div className="container mx-auto">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-bold text-primary mb-2">Set Seating Plan</h1>
                <p className="text-lg text-light-text">Choose an upcoming event to start configuring the seating arrangement.</p>
            </div>
            
            {upcomingEvents.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {upcomingEvents.map(event => (
                        <div key={event.id} className="bg-white rounded-xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 flex flex-col overflow-hidden">
                            <div className="p-6 flex-grow">
                                <div className="flex items-center mb-4">
                                    <div className="p-3 rounded-full bg-highlight/10 mr-4">
                                        <IconEvent className="h-6 w-6 text-highlight" />
                                    </div>
                                    <h2 className="text-xl font-bold text-primary truncate">{event.name}</h2>
                                </div>
                                <div className="text-sm text-light-text space-y-2">
                                    <p><span className="font-semibold">Date:</span> {new Date(event.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                                    <p><span className="font-semibold">Location:</span> {event.location}</p>
                                </div>
                            </div>
                            <button 
                                onClick={() => handleEventSelect(event.id)}
                                className="w-full bg-gray-50 hover:bg-highlight text-highlight hover:text-white font-semibold py-3 px-6 flex justify-between items-center transition-colors duration-300"
                            >
                                <span>Configure Seating</span>
                                <IconChevronRight className="h-5 w-5" />
                            </button>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="text-center bg-white p-12 rounded-lg shadow-md">
                    <h2 className="text-2xl font-semibold text-primary">No Upcoming Events</h2>
                    <p className="text-light-text mt-2">There are no upcoming events to configure. Please create a new event first.</p>
                </div>
            )}
        </div>
    );
};

export default SetSeatingPlan;
