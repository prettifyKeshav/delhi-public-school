"use client";

import React, { useState, useRef, useEffect } from "react";
import "@/uploads/styles/component/component.css"

const CustomSelect = ({
    id,
    name,
    placeholder = "Select an option",
    options = [],
    value,
    onChange,
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const [internalValue, setInternalValue] = useState(value ?? "");
    const wrapperRef = useRef(null);

    const currentValue = value !== undefined ? value : internalValue;
    const selectedOption = options.find((opt) => opt.value === currentValue);

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
                setIsOpen(false);
            }
        };
        const handleKeyDown = (e) => {
            if (e.key === "Escape") setIsOpen(false);
        };
        document.addEventListener("mousedown", handleClickOutside);
        document.addEventListener("keydown", handleKeyDown);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, []);

    const handleSelect = (optValue) => {
        if (value === undefined) {
            setInternalValue(optValue);
        }
        onChange?.(optValue);
        setIsOpen(false);
    };

    return (
        <div
            ref={wrapperRef}
            className={`custom-select ${isOpen ? "open" : ""} ${currentValue ? "has-value" : ""}`}
        >
            <input type="hidden" id={id} name={name} value={currentValue} />
            <button
                type="button"
                className="custom-select-trigger form-control"
                onClick={() => setIsOpen((prev) => !prev)}
                aria-haspopup="listbox"
                aria-expanded={isOpen}
            >
                <span className={selectedOption ? "selected-label" : "placeholder-label"}>
                    {selectedOption ? selectedOption.label : placeholder}
                </span>
                <svg
                    className="select-arrow"
                    width="25"
                    height="25"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                >
                    <polyline points="6 9 12 15 18 9" />
                </svg>
            </button>

            {isOpen && (
                <ul className="custom-select-menu" role="listbox">
                    {options.map((opt) => (
                        <li
                            key={opt.value}
                            role="option"
                            aria-selected={opt.value === currentValue}
                            className={`custom-select-option ${opt.value === currentValue ? "selected" : ""}`}
                            onClick={() => handleSelect(opt.value)}
                        >
                            {opt.label}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default CustomSelect;
