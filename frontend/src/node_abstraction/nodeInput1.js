// node input1

import { useEffect, useState } from 'react';

export default function NodeInput1({ name, data }) {

    const [currVal, setCurrVal] = useState(data?.text || '{{input}}');

    const [variables, setVariable] = useState([])

    const handleChange = (e) => {
        e.target.style.height = "auto";
        e.target.style.height = e.target.scrollHeight + "px";
        setCurrVal(e.target.value);
    };

    useEffect(() => {
        if (currVal) {
            const matches = [...currVal.matchAll(/\{\{(.*?)\}\}/g)];
            const tempVariables = matches.map(match => match[1].trim());
            setVariable(tempVariables);
        }
        else {
            setVariable([]);
        }
    }, [currVal])

    return (<div className='w-full flex flex-col justify-center items-center bg-yellow-100 p-2 rounded-md'>
        <label className='w-full flex flex-col justify-center items-start'><span className='font-semibold'>{name}</span>
            <textarea
                className="w-full resize-none rounded-md border border-gray-300 p-3 outline-none transition overflow-hidden"
                value={currVal}
                onChange={handleChange}
                rows={1} />
        </label>
        <div className='w-full flex justify-start flex-wrap gap-2 mt-2'>
            {variables.map((item, index) => (
                <span key={index} className={`text-xs text-white px-4 py-1 rounded-md bg-green-400`}>{item}</span>
            ))}
        </div>
    </div>
    )
}