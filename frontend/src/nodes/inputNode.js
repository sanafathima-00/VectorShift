// Component for input nodes in the pipeline
import { useState } from 'react';
import { Handle, Position } from 'reactflow';
import { BaseNode } from './baseNode';

export const InputNode = ({ id, data }) => {
  // State for input name and type
  const [currName, setCurrName] = useState(data?.inputName || id.replace('customInput-', 'Input '));
  const [inputType, setInputType] = useState(data.inputType || 'Text');

  // Handler for name change
  const handleNameChange = (e) => {
    setCurrName(e.target.value);
  };

  // Handler for type change
  const handleTypeChange = (e) => {
    setInputType(e.target.value);
  };

  return (
    <BaseNode id={id} title="Input">
      <div>
        <label htmlFor={`${id}-name`}>Name:</label>
        <input
          id={`${id}-name`}
          type="text"
          value={currName}
          onChange={handleNameChange}
        />
      </div>
      <div>
        <label htmlFor={`${id}-type`}>Type:</label>
        <select id={`${id}-type`} value={inputType} onChange={handleTypeChange}>
          <option value="Text">Text</option>
          <option value="File">File</option>
        </select>
      </div>
      <Handle
        type="source"
        position={Position.Right}
        id={`${id}-value`}
      />
    </BaseNode>
  );
};
