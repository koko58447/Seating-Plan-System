import React, { useState, useRef, useEffect } from 'react';
import { IconPlus, IconTrash, IconPencil, IconX } from './icons';

interface Table {
  id: number;
  shape: 'round' | 'rectangle';
  name: string;
  seats: number;
  x: number;
  y: number;
  width: number;
  height: number;
}

const SeatArrangement: React.FC = () => {
  const [tables, setTables] = useState<Table[]>([]);
  const [selectedTableId, setSelectedTableId] = useState<number | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const canvasRef = useRef<HTMLDivElement>(null);

  const [dragging, setDragging] = useState<{ id: number; offsetX: number; offsetY: number } | null>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!dragging || !canvasRef.current) return;
      
      const canvasRect = canvasRef.current.getBoundingClientRect();
      let newX = e.clientX - canvasRect.left - dragging.offsetX;
      let newY = e.clientY - canvasRect.top - dragging.offsetY;

      setTables(prevTables =>
        prevTables.map(t =>
          t.id === dragging.id
            ? { ...t, x: Math.max(0, Math.min(newX, canvasRect.width - t.width)), y: Math.max(0, Math.min(newY, canvasRect.height - t.height)) }
            : t
        )
      );
    };

    const handleMouseUp = () => {
      setDragging(null);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [dragging]);

  const addTable = (shape: 'round' | 'rectangle') => {
    const newTable: Table = {
      id: Date.now(),
      shape,
      name: `Table ${tables.length + 1}`,
      seats: shape === 'round' ? 8 : 4,
      x: 50,
      y: 50,
      width: shape === 'round' ? 100 : 150,
      height: 100,
    };
    setTables([...tables, newTable]);
  };
  
  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>, table: Table) => {
    e.preventDefault();
    setSelectedTableId(table.id);
    const offsetX = e.nativeEvent.offsetX;
    const offsetY = e.nativeEvent.offsetY;
    setDragging({ id: table.id, offsetX, offsetY });
  };
  
  const openModal = (table: Table) => {
    setSelectedTableId(table.id);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedTableId(null);
  };
  
  const handleSaveTable = (updatedTable: Table) => {
    setTables(tables.map(t => t.id === updatedTable.id ? updatedTable : t));
    closeModal();
  };

  const deleteTable = (id: number) => {
    if(window.confirm('Are you sure you want to delete this table?')) {
        setTables(tables.filter(t => t.id !== id));
    }
  };

  const selectedTable = tables.find(t => t.id === selectedTableId);

  return (
    <div className="flex flex-col h-full">
      <h1 className="text-3xl font-bold text-primary mb-4">Seat Arrangement</h1>
      <div className="flex items-center space-x-4 mb-4 p-4 bg-white rounded-lg shadow">
        <button onClick={() => addTable('round')} className="flex items-center bg-blue-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-blue-600 transition-colors">
          <IconPlus className="h-5 w-5 mr-2" /> Add Round Table
        </button>
        <button onClick={() => addTable('rectangle')} className="flex items-center bg-green-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-green-600 transition-colors">
          <IconPlus className="h-5 w-5 mr-2" /> Add Rectangle Table
        </button>
      </div>

      <div className="flex-grow bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg relative overflow-hidden" ref={canvasRef}>
        {tables.map(table => (
          <div
            key={table.id}
            onMouseDown={(e) => handleMouseDown(e, table)}
            style={{
              position: 'absolute',
              left: table.x,
              top: table.y,
              width: table.width,
              height: table.height,
              borderRadius: table.shape === 'round' ? '50%' : '0.25rem',
              backgroundColor: 'rgba(74, 85, 104, 0.8)',
              border: `2px solid ${selectedTableId === table.id ? '#38b2ac' : '#2d3748'}`,
              cursor: 'move',
              color: 'white',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
              userSelect: 'none',
              padding: '5px',
              textAlign: 'center'
            }}
          >
            <div className="font-bold text-sm truncate">{table.name}</div>
            <div className="text-xs">({table.seats} seats)</div>
             <div className="absolute top-1 right-1 flex space-x-1 opacity-50 hover:opacity-100 transition-opacity">
                <button onClick={(e) => { e.stopPropagation(); openModal(table); }} className="p-1 bg-white/20 rounded-full text-white hover:bg-white/40"><IconPencil className="w-3 h-3"/></button>
                <button onClick={(e) => { e.stopPropagation(); deleteTable(table.id); }} className="p-1 bg-white/20 rounded-full text-white hover:bg-white/40"><IconTrash className="w-3 h-3"/></button>
            </div>
          </div>
        ))}
      </div>
      {isModalOpen && selectedTable && <EditTableModal table={selectedTable} onSave={handleSaveTable} onClose={closeModal} />}
    </div>
  );
};

// Modal Component
interface EditTableModalProps {
    table: Table;
    onSave: (table: Table) => void;
    onClose: () => void;
}

const EditTableModal: React.FC<EditTableModalProps> = ({ table, onSave, onClose }) => {
    const [formData, setFormData] = useState(table);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: name === 'seats' ? parseInt(value, 10) || 0 : value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(formData);
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center">
            <div className="bg-white rounded-lg shadow-xl p-6 sm:p-8 w-full max-w-sm m-4">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-primary">Edit Table</h2>
                    <button onClick={onClose}><IconX className="h-6 w-6 text-gray-500 hover:text-gray-800"/></button>
                </div>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700">Table Name</label>
                        <input type="text" name="name" id="name" value={formData.name} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-highlight focus:border-highlight sm:text-sm" required />
                    </div>
                    <div>
                        <label htmlFor="seats" className="block text-sm font-medium text-gray-700">Number of Seats</label>
                        <input type="number" name="seats" id="seats" value={formData.seats} onChange={handleChange} min="1" className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-highlight focus:border-highlight sm:text-sm" required />
                    </div>
                    <div className="flex justify-end space-x-3 pt-4">
                        <button type="button" onClick={onClose} className="bg-gray-200 text-gray-800 font-bold py-2 px-4 rounded-lg hover:bg-gray-300 transition-colors">Cancel</button>
                        <button type="submit" className="bg-highlight text-white font-bold py-2 px-4 rounded-lg hover:bg-teal-600 transition-colors">Save</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default SeatArrangement;
