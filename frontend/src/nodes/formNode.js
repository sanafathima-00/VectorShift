// Component for form nodes in the pipeline
import { useState } from 'react';
import { Handle, Position } from 'reactflow';
import { BaseNode } from './baseNode';

export const FormNode = ({ id, data }) => {
  // State for name and place fields
  const [name, setName] = useState(data?.name || 'Name');
  const [place, setPlace] = useState(data?.place || 'Place');

  // Handler for name change
  const handleNameChange = (e) => {
    setName(e.target.value);
  };

  // Handler for place change
  const handlePlaceChange = (e) => {
    setPlace(e.target.value);
  };

  return (
    <BaseNode id={id} title="Form">
      <label htmlFor={`${id}-name`}>Name:</label>
      <input
        id={`${id}-name`}
        type="text"
        value={name}
        onChange={handleNameChange}
      />

      <label htmlFor={`${id}-place`}>Place:</label>
      <input
        id={`${id}-place`}
        type="text"
        value={place}
        onChange={handlePlaceChange}
      />

      <Handle type="source" position={Position.Right} id={`${id}-output`} />
    </BaseNode>
  );
};
