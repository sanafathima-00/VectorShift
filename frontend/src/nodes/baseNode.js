// Base component for all pipeline nodes
import React from 'react';
import { useStore } from '../store';
import './baseNode.css';

export const BaseNode = ({ id, title, children }) => {
  // Get removeNode function from store
  const removeNode = useStore((state) => state.removeNode);

  // Handler for delete button
  const handleDelete = () => {
    removeNode(id);
  };

  return (
    <div className="node-container">
      <div className="node-header">
        <span className="node-title">{title}</span>
        <button className="node-delete-button" onClick={handleDelete}>
          &#x2715;
        </button>
      </div>
      <div className="node-content">
        {children}
      </div>
    </div>
  );
};
