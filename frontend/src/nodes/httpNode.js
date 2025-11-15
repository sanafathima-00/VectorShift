// Component for HTTP request nodes in the pipeline
import { useState } from 'react';
import { Handle, Position } from 'reactflow';
import { BaseNode } from './baseNode';

export const HttpNode = ({ id, data }) => {
  // State for HTTP method and URL
  const [method, setMethod] = useState(data?.method || 'GET');
  const [url, setUrl] = useState(data?.url || 'https://api.example.com/data');

  // Handler for method change
  const handleMethodChange = (e) => {
    setMethod(e.target.value);
  };

  // Handler for URL change
  const handleUrlChange = (e) => {
    setUrl(e.target.value);
  };

  return (
    <BaseNode id={id} title="HTTP Request">
      <Handle type="target" position={Position.Left} id={`${id}-input`} />
      <Handle type="source" position={Position.Right} id={`${id}-output`} />

      <label htmlFor={`${id}-method`}>Method:</label>
      <select id={`${id}-method`} value={method} onChange={handleMethodChange}>
        <option value="GET">GET</option>
        <option value="POST">POST</option>
        <option value="PUT">PUT</option>
        <option value="DELETE">DELETE</option>
      </select>

      <label htmlFor={`${id}-url`}>URL:</label>
      <input
        id={`${id}-url`}
        type="text"
        value={url}
        onChange={handleUrlChange}
      />

    </BaseNode>
  );
};
