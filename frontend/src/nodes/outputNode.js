// Component for output nodes in the pipeline
import { useState } from 'react';
import { Handle, Position } from 'reactflow';
import { BaseNode } from './baseNode';

export const OutputNode = ({ id, data }) => {
  // State for output name and type
  const [currName, setCurrName] = useState(data?.outputName || id.replace('customOutput-', 'Output '));
  const [outputType, setOutputType] = useState(data.outputType || 'Text');

  // Handler for name change
  const handleNameChange = (e) => {
    setCurrName(e.target.value);
  };

  // Handler for type change
  const handleTypeChange = (e) => {
    setOutputType(e.target.value);
  };

  return (
    <BaseNode id={id} title="Output">
      <Handle
        type="target"
        position={Position.Left}
        id={`${id}-value`}
      />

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
        <select id={`${id}-type`} value={outputType} onChange={handleTypeChange}>
          <option value="Text">Text</option>
          <option value="Image">Image</option>
        </select>
      </div>

    </BaseNode>
  );
};
