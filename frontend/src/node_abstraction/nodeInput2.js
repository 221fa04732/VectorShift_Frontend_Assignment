// node input2

import { useState } from 'react';

export default function NodeInput2({ name, id, data }) {
    const [currVal, setCurrVal] = useState(data?.outputName || id.replace('customOutput-', 'output_'));

    const handleChange = (e) => {
        e.target.style.height = "auto";
        e.target.style.height = e.target.scrollHeight + "px";
        setCurrVal(e.target.value);
    };

    return (
        <div className='w-full flex flex-col justify-center items-center bg-emerald-200 p-2 rounded-md'>
            <label className='w-full flex flex-col justify-center items-start'>
                <span className='font-semibold'>{name}</span>
                <textarea
                    className="w-full resize-none rounded-md border border-gray-300 p-3 outline-none transition overflow-hidden"
                    value={currVal}
                    onChange={handleChange}
                    rows={1} 
                />
            </label>
        </div>
    )
}
