// submit.js

import { useStore } from "./store";
import axios from "axios";
import toast from "react-hot-toast";

export const SubmitButton = () => {
    const { nodes, edges } = useStore();

    const graphInfo = async () => {
        try {
            const data = await axios.post("http://127.0.0.1:8000/pipelines/parse", {
                nodes,
                edges,
            });

            if (data) {
                console.log(data.data)
                toast.custom((t) => (
                    <div
                        className={`${t.visible ? "animate-toast-enter" : "animate-toast-leave"
                            } max-w-md w-full bg-white shadow-2xl rounded-2xl pointer-events-auto flex flex-col ring-1 ring-black ring-opacity-10 overflow-hidden border border-gray-100`}
                    >
                        <div className="flex flex-col justify-center items-center w-full py-6 px-6 gap-3">
                            <div className="font-bold text-lg text-gray-900 mb-2 border-b border-gray-200 w-full text-center pb-2">
                                DAG Information
                            </div>
                            <div className="text-gray-700 w-full flex justify-between">
                                <span>Nodes:</span>
                                <span>{data.data.num_nodes}</span>
                            </div>
                            <div className="text-gray-700 w-full flex justify-between">
                                <span>Edges:</span>
                                <span>{data.data.num_edges}</span>
                            </div>
                            <div className="text-gray-700 w-full flex justify-between">
                                <span>DAG:</span>
                                <span>{data.data.is_dag ? "True" : "False"}</span>
                            </div>
                            <button
                                onClick={() => toast.dismiss(t.id)}
                                className="mt-4 w-full sm:w-auto rounded-lg px-6 py-2 bg-red-500 text-white font-semibold hover:bg-red-600 transition shadow focus:outline-none focus:ring-2 focus:ring-red-400"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                ));
                return;
            }
            toast.error("Something went wrong");
        } catch (error) {
            toast.error("Server Error");
        }
    };

    return (
        <div className="flex justify-center items-center">
            <button
                type="submit"
                onClick={graphInfo}
                className="px-6 py-3 rounded-lg bg-green-500 text-white font-semibold shadow-md hover:bg-green-600 transition focus:outline-none focus:ring-2 focus:ring-green-400"
            >
                Submit
            </button>
        </div>
    );
};
