// Component for LLM (Large Language Model) nodes in the pipeline
import { useState } from 'react';
import { Handle, Position } from 'reactflow';
import { BaseNode } from './baseNode';

export const LLMNode = ({ id, data }) => {
  // State for prompt text
  const [prompt, setPrompt] = useState(data?.prompt || 'Enter a prompt...');

  // Handler for prompt change
  const handlePromptChange = (e) => {
    setPrompt(e.target.value);
  };

  return (
    <BaseNode id={id} title="LLM">
      <Handle
        type="target"
        position={Position.Left}
        id={`${id}-system`}
        style={{ top: '33.33%' }}
      />
      <Handle
        type="target"
        position={Position.Left}
        id={`${id}-prompt`}
        style={{ top: '66.66%' }}
      />

      <label htmlFor={`${id}-prompt-text`}>Prompt:</label>
      <textarea
        id={`${id}-prompt-text`}
        value={prompt}
        onChange={handlePromptChange}
        rows={2}
      />

      <Handle
        type="source"
        position={Position.Right}
        id={`${id}-response`}
      />
    </BaseNode>
  );
};
