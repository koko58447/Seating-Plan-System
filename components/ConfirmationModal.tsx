import React from 'react';
import { IconTrash, IconX } from './icons';

interface ConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
}

const ConfirmationModal: React.FC<ConfirmationModalProps> = ({ isOpen, onClose, onConfirm, title, message }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center p-4" aria-modal="true" role="dialog">
      <div className="bg-white rounded-lg shadow-xl p-6 sm:p-8 w-full max-w-md m-4 transform transition-all" >
        <div className="flex justify-between items-start mb-4">
          <h2 className="text-2xl font-bold text-primary">{title}</h2>
          <button onClick={onClose} aria-label="Close modal">
            <IconX className="h-6 w-6 text-gray-500 hover:text-gray-800" />
          </button>
        </div>
        <p className="text-light-text mb-6">{message}</p>
        <div className="flex justify-end space-x-3">
          <button 
            type="button" 
            onClick={onClose} 
            className="bg-gray-200 text-gray-800 font-bold py-2 px-4 rounded-lg hover:bg-gray-300 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-400"
          >
            Cancel
          </button>
          <button 
            type="button" 
            onClick={onConfirm} 
            className="bg-red-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-red-700 transition-colors flex items-center focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
          >
            <IconTrash className="h-5 w-5 mr-2" />
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmationModal;
