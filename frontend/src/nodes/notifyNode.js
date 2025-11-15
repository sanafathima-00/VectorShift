// Component for notification nodes in the pipeline
import { useState } from 'react';
import { Handle, Position } from 'reactflow';
import { BaseNode } from './baseNode';

export const NotifyNode = ({ id, data }) => {
  // State for platform and recipient
  const [platform, setPlatform] = useState(data?.platform || 'default');
  const [recipient, setRecipient] = useState(data?.recipient || "Enter recipient's mail ID");

  // Handler for platform change
  const handlePlatformChange = (e) => {
    setPlatform(e.target.value);
  };

  // Handler for recipient change
  const handleRecipientChange = (e) => {
    setRecipient(e.target.value);
  };

  return (
    <BaseNode id={id} title="Notification">
      <Handle
        type="target"
        position={Position.Left}
        id={`${id}-body`}
        style={{ top: '60%' }}
      />

      <label htmlFor={`${id}-platform`}>Platform:</label>
      <select id={`${id}-platform`} value={platform} onChange={handlePlatformChange}>
        <option value="default" disabled>Select platform</option>
        <option value="gmail">Gmail</option>
        <option value="outlook">Outlook</option>
        <option value="slack">Slack</option>
      </select>

      <label htmlFor={`${id}-recipient`}>Recipient:</label>
      <input
        id={`${id}-recipient`}
        type="text"
        value={recipient}
        onChange={handleRecipientChange}
      />
    </BaseNode>
  );
};
