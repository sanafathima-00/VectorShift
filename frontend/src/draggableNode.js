// Component for draggable nodes in the toolbar
export const DraggableNode = ({ type, label }) => {
  // Handler for drag start
  const onDragStart = (event, nodeType) => {
    const appData = { nodeType }
    event.target.style.cursor = 'grabbing';
    event.dataTransfer.setData('application/reactflow', JSON.stringify(appData));
    event.dataTransfer.effectAllowed = 'move';
  };

  // Handler for drag end
  const onDragEnd = (event) => {
    event.target.style.cursor = 'grab';
  }

  return (
    <div
      className="draggable-node"
      onDragStart={(event) => onDragStart(event, type)}
      onDragEnd={(event) => onDragEnd(event)}
      draggable
    >
      <span>{label}</span>
    </div>
  );
};
