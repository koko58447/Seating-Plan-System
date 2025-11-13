
import React from 'react';

const Dashboard: React.FC = () => {
  return (
    <div className="bg-white p-8 rounded-lg shadow-lg animate-fade-in-down">
      <h1 className="text-3xl font-bold text-primary mb-4">Welcome to Seating Plan System</h1>
      <p className="text-light-text text-lg leading-relaxed">
        This is your dashboard where you can create and manage events, arrange seating plans, and keep track of your guest lists. Use the navigation bar on the left to access different features and settings.
      </p>
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
              <h2 className="text-xl font-semibold text-primary mb-2">Create an Event</h2>
              <p className="text-light-text">Start by creating a new event. Add details, set the date, and specify the location.</p>
              <button className="mt-4 px-4 py-2 bg-highlight text-white font-semibold rounded-lg hover:bg-teal-600 transition-colors">
                  New Event
              </button>
          </div>
          <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
              <h2 className="text-xl font-semibold text-primary mb-2">Manage Guests</h2>
              <p className="text-light-text">Import your guest list or add guests manually to your created events.</p>
              <button className="mt-4 px-4 py-2 bg-highlight text-white font-semibold rounded-lg hover:bg-teal-600 transition-colors">
                  Go to Guest Lists
              </button>
          </div>
          <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
              <h2 className="text-xl font-semibold text-primary mb-2">Design Seating</h2>
              <p className="text-light-text">Arrange tables and assign guests to seats with our intuitive drag-and-drop interface.</p>
              <button className="mt-4 px-4 py-2 bg-highlight text-white font-semibold rounded-lg hover:bg-teal-600 transition-colors">
                  Open Seating Chart
              </button>
          </div>
      </div>
    </div>
  );
};

export default Dashboard;
