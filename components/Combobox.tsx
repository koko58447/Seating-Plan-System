
import React, { useState, useEffect, useRef } from 'react';

export interface ComboboxOption {
    id: string;
    name: string;
}

interface ComboboxProps {
    options: ComboboxOption[];
    value: string;
    onChange: (e: React.ChangeEvent<{ name: string; value: string }>) => void;
    name: string;
    id: string;
    placeholder: string;
}

const Combobox: React.FC<ComboboxProps> = ({ options, value, onChange, name, id, placeholder }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const wrapperRef = useRef<HTMLDivElement>(null);

    // Sync search term with value from parent form state
    useEffect(() => {
        const selected = options.find(o => o.id === value);
        setSearchTerm(selected ? selected.name : '');
    }, [value, options]);

    // Handle clicks outside to close the dropdown
    useEffect(() => {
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

    const inputClass = "mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-highlight focus:border-highlight sm:text-sm";

    return (
        <div className="relative" ref={wrapperRef}>
            <input
                type="text"
                id={id}
                placeholder={placeholder}
                value={searchTerm}
                onChange={(e) => {
                    setSearchTerm(e.target.value);
                    if (!isOpen) setIsOpen(true);
                     if (value) {
                        onChange({ target: { name, value: '' } } as React.ChangeEvent<{ name: string; value: string }>);
                    }
                }}
                onFocus={() => setIsOpen(true)}
                className={inputClass}
                autoComplete="off"
            />
            {isOpen && (
                <ul className="absolute z-20 w-full mt-1 bg-white shadow-lg max-h-56 rounded-md py-1 text-base ring-1 ring-black ring-opacity-5 overflow-auto focus:outline-none sm:text-sm">
                    {filteredOptions.length > 0 ? (
                        filteredOptions.map(option => (
                            <li
                                key={option.id}
                                onClick={() => handleSelect(option)}
                                className="cursor-pointer select-none relative py-2 pl-4 pr-4 text-gray-900 hover:bg-teal-50"
                            >
                                <span className={`block truncate ${option.id === value ? 'font-semibold' : 'font-normal'}`}>{option.name}</span>
                            </li>
                        ))
                    ) : (
                        <li className="cursor-default select-none relative py-2 pl-4 pr-4 text-gray-500">
                            No results found
                        </li>
                    )}
                </ul>
            )}
        </div>
    );
};

export default Combobox;
