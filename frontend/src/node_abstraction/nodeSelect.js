import { useState } from "react";
import { ChevronDown } from "lucide-react";

export default function NodeSelect({ name, options, data }) {
    const [inputType, setInputType] = useState(data.inputType || "Text");
    const [open, setOpen] = useState(false);

    const handleSelect = (value) => {
        setInputType(value);
        setOpen(false);
    };

    return (<div className="w-full flex flex-col justify-center items-center bg-red-200 p-2 rounded-md relative">
        <label className="w-full flex flex-col justify-center items-start">
            <span className="font-semibold mb-1">{name}</span>
            <button
                type="button"
                onClick={() => setOpen(!open)}
                className="w-full flex items-center justify-between rounded-lg border border-gray-300  bg-white px-3 py-2 text-gray-800 text-sm shadow-sm 
                    focus:border-red-500 focus:ring-2 focus:ring-red-400 
                    outline-none transition cursor-pointer">
                {options.find((o) => o.value === inputType)?.key || "Select"}
                <ChevronDown size={16} className="ml-2 text-gray-500" />
            </button>
        </label>
        {open && (
            <ul className="absolute top-full left-0 w-full mt-1 rounded-lg border border-gray-200 bg-white shadow-lg z-10">
                {options.map((item, index) => (
                    <li
                        key={index}
                        onClick={() => handleSelect(item.value)}
                        className={`px-3 py-2 text-sm cursor-pointer hover:bg-red-100 
                        ${item.value === inputType ? "bg-red-50 font-medium text-red-600" : "text-gray-800"}`}
                    >{item.key}</li>
                ))}
            </ul>
        )}
    </div>
)}
