// Component for dashboard nodes in the pipeline
import { useState } from 'react';
import { Handle, Position } from 'reactflow';
import { BaseNode } from './baseNode';

export const DashboardNode = ({ id, data }) => {
  // State for parameter and chart type
  const [parameter, setParameter] = useState(data?.parameter || 'default');
  const [chartType, setChartType] = useState(data?.chartType || 'default');

  // Handler for parameter change
  const handleParameterChange = (e) => {
    setParameter(e.target.value);
  };

  // Handler for chart type change
  const handleChartTypeChange = (e) => {
    setChartType(e.target.value);
  };

  return (
    <BaseNode id={id} title="Dashboard">
      <Handle type="target" position={Position.Left} id={`${id}-input`} />

      <label htmlFor={`${id}-parameter`}>Parameter:</label>
      <select id={`${id}-parameter`} value={parameter} onChange={handleParameterChange}>
        <option value="default" disabled>Select a parameter</option>
        <option value="place">Place</option>
        <option value="marks">Marks</option>
        <option value="sales">Sales</option>
      </select>

      <label htmlFor={`${id}-chart`}>Chart Type:</label>
      <select id={`${id}-chart`} value={chartType} onChange={handleChartTypeChange}>
        <option value="default" disabled>Select a chart</option>
        <option value="bar">Bar Chart</option>
        <option value="timeseries">Time Series</option>
        <option value="pie">Pie Chart</option>
      </select>

    </BaseNode>
  );
};
