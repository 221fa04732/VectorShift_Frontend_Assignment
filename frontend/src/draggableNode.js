// draggableNode.js

export const DraggableNode = ({ type, label, Icon }) => {
  const onDragStart = (event, nodeType) => {
    const appData = { nodeType };
    event.target.style.cursor = "grabbing";
    event.dataTransfer.setData("application/reactflow", JSON.stringify(appData));
    event.dataTransfer.effectAllowed = "move";
  };

  return (
    <div
      onDragStart={(event) => onDragStart(event, type)}
      onDragEnd={(event) => (event.target.style.cursor = "grab")}
      draggable
      className="flex flex-col items-center justify-center min-w-[80px] h-[80px] bg-white rounded-2xl shadow-md 
                 p-3 cursor-grab hover:shadow-xl transition-all duration-200"
    >
      {Icon && <Icon className="w-6 h-6 mb-1 text-gray-800" />}
      <span className="text-gray-500 font-medium text-xs">{label}</span>
    </div>
  );
};
