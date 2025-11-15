// Component for scheduling nodes in the pipeline
import { useState } from 'react';
import { Handle, Position } from 'reactflow';
import { BaseNode } from './baseNode';

export const ScheduleNode = ({ id, data }) => {
  // State for time value and unit
  const [timeValue, setTimeValue] = useState(data?.timeValue || 10);
  const [timeUnit, setTimeUnit] = useState(data?.timeUnit || 'minutes');

  // Handler for value change
  const handleValueChange = (e) => {
    setTimeValue(e.target.value);
  };

  // Handler for unit change
  const handleUnitChange = (e) => {
    setTimeUnit(e.target.value);
  };

  return (
    <BaseNode id={id} title="Schedule">
      <Handle type="source" position={Position.Right} id={`${id}-output`} />

      <label>Trigger every:</label>
      <div style={{ display: 'flex', gap: '8px' }}>
        <input
          type="text"
          value={timeValue}
          onChange={handleValueChange}
          style={{ width: '60px' }}
        />
        <select value={timeUnit} onChange={handleUnitChange}>
          <option value="seconds">Seconds</option>
          <option value="minutes">Minutes</option>
          <option value="hours">Hours</option>
          <option value="days">Days</option>
        </select>
      </div>

    </BaseNode>
  );
};
