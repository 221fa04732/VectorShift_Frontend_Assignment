// Node.js

import { Handle, Position } from "reactflow";

export const Node = ({
    id,
    type = "generic",
    label,
    inputs = [],
    outputs = [],
    children,
    width =400,
    style = {},
}) => {
    return (
        <div
            style={{
                width,
                border: "2px solid blue",
                borderRadius: "10px",
                ...style,
            }}>
            {inputs.map((input, index) => (
                <Handle
                    key={input.id}
                    type="target"
                    position={Position.Left}
                    id={`${id}-${input.id}`}
                    style={{
                    top: `${((index + 1) / (inputs.length + 1)) * 100}%`,
                    width: 12,     
                    height: 12,    
                    background: "green",
                    borderRadius: "50%",
                }}/>
            ))}
            <div className="flex flex-col justify-center items-center w-full">
                <div className="bg-blue-500 text-white w-full rounded-t-lg flex justify-center py-2 font-semibold font-mono text-xl">{label}</div>
                <div className="w-full p-2 flex flex-col justify-center items-start gap-4 bg-blue-300 rounded-b-lg">{children}</div>
            </div>
            {outputs.map((output) => (
                <Handle
                    key={output.id}
                    type="source"
                    position={Position.Right}
                    id={`${id}-${output.id}`}
                    style={{
                    width: 12,     
                    height: 12,    
                    background: "red",
                    borderRadius: "50%",
                }}/>
            ))}
        </div>
    );
};