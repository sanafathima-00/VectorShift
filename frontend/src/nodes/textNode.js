// Component for text processing nodes in the pipeline
import { useState, useEffect, useRef } from 'react';
import { Handle, Position } from 'reactflow';
import { BaseNode } from './baseNode';

export const TextNode = ({ id, data }) => {
  // State for text content and variables
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const [variables, setVariables] = useState([]);
  const textareaRef = useRef(null);

  useEffect(() => {
    // Auto-resize textarea
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }

    // Extract dynamic variables from text
    const variableRegex = /{{\s*([a-zA-Z0-9_]+)\s*}}/g;
    const matches = [...currText.matchAll(variableRegex)];
    const uniqueVariables = new Set(matches.map(match => match[1]));

    const dynamicVariables = Array.from(uniqueVariables).filter(
      (variable) => variable !== 'input'
    );

    setVariables(dynamicVariables);

  }, [currText]);

  // Handler for text change
  const handleTextChange = (e) => {
    setCurrText(e.target.value);
  };

  return (
    <BaseNode id={id} title="Text">
      <Handle
        type="target"
        position={Position.Left}
        id={`${id}-input`}
        style={{ top: '50%' }}
      />

      {variables.map((variable, index) => (
        <Handle
          key={variable}
          type="target"
          position={Position.Left}
          id={`${id}-${variable}`}
          style={{ top: `${65 + index * 15}%` }}
        />
      ))}

      <label htmlFor={`${id}-text`}>Text:</label>
      <textarea
        id={`${id}-text`}
        ref={textareaRef}
        value={currText}
        onChange={handleTextChange}
        rows={1}
      />

      <Handle
        type="source"
        position={Position.Right}
        id={`${id}-output`}
      />
    </BaseNode>
  );
};
