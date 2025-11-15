// Component for if/else conditional nodes in the pipeline
import { Handle, Position } from 'reactflow';
import { BaseNode } from './baseNode';

export const IfElseNode = ({ id, data }) => {
  return (
    <BaseNode id={id} title="If/Else">
      <Handle type="target" position={Position.Left} id={`${id}-input`} />

      <Handle type="source" position={Position.Right} id={`${id}-true`} style={{ top: '33%' }} />

      <Handle type="source" position={Position.Right} id={`${id}-false`} style={{ top: '66%' }} />

      <div style={{ textAlign: 'right', paddingRight: '15px' }}>
        <div style={{ marginBottom: '18px', fontWeight: '500' }}>True</div>
        <div style={{ fontWeight: '500' }}>False</div>
      </div>

    </BaseNode>
  );
};
