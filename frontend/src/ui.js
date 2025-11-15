// Component for the drag-and-drop pipeline UI using React Flow
import { useState, useRef, useCallback } from 'react';
import ReactFlow, { Controls, Background, MiniMap } from 'reactflow';
import { useStore } from './store';
import { shallow } from 'zustand/shallow';

// Import node components
import { InputNode } from './nodes/inputNode';
import { LLMNode } from './nodes/llmNode';
import { OutputNode } from './nodes/outputNode';
import { TextNode } from './nodes/textNode';
import { NotifyNode } from './nodes/notifyNode';
import { FormNode } from './nodes/formNode';
import { DashboardNode } from './nodes/dashboardNode';
import { ScheduleNode } from './nodes/scheduleNode';
import { HttpNode } from './nodes/httpNode';
import { IfElseNode } from './nodes/ifelseNode';

import 'reactflow/dist/style.css';

const proOptions = { hideAttribution: true };

// Mapping of node types to components
const nodeTypes = {
  customInput: InputNode,
  text: TextNode,
  llm: LLMNode,
  customOutput: OutputNode,
  email: NotifyNode,
  form: FormNode,
  dashboard: DashboardNode,
  schedule: ScheduleNode,
  http: HttpNode,
  ifelse: IfElseNode,
};

// Default options for edges
const defaultEdgeOptions = {
  style: {
    stroke: 'var(--connection-lines)',
    strokeWidth: 2,
  },
  type: 'smoothstep',
  markerEnd: {
    type: 'arrowclosed',
    color: 'var(--connection-lines)',
  },
};

const selector = (state) => ({
  nodes: state.nodes,
  edges: state.edges,
  getNodeID: state.getNodeID,
  addNode: state.addNode,
  onNodesChange: state.onNodesChange,
  onEdgesChange: state.onEdgesChange,
  onConnect: state.onConnect,
});

export const PipelineUI = () => {
    const reactFlowWrapper = useRef(null);
    const [reactFlowInstance, setReactFlowInstance] = useState(null);
    const {
      nodes,
      edges,
      getNodeID,
      addNode,
      onNodesChange,
      onEdgesChange,
      onConnect
    } = useStore(selector, shallow);

    // Function to initialize node data
    const getInitNodeData = (nodeID, type) => {
      let nodeData = { id: nodeID, nodeType: `${type}` };
      return nodeData;
    }

    // Handler for dropping nodes
    const onDrop = useCallback(
        (event) => {
          event.preventDefault();

          const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect();
          if (event?.dataTransfer?.getData('application/reactflow')) {
            const appData = JSON.parse(event.dataTransfer.getData('application/reactflow'));
            const type = appData?.nodeType;

            if (typeof type === 'undefined' || !type) {
              return;
            }

            const position = reactFlowInstance.project({
              x: event.clientX - reactFlowBounds.left,
              y: event.clientY - reactFlowBounds.top,
            });

            const nodeID = getNodeID(type);
            const newNode = {
              id: nodeID,
              type,
              position,
              data: getInitNodeData(nodeID, type),
            };

            addNode(newNode);
          }
        },
        [reactFlowInstance, addNode, getNodeID]
    );

    // Handler for drag over
    const onDragOver = useCallback((event) => {
        event.preventDefault();
        event.dataTransfer.dropEffect = 'move';
    }, []);

    return (
        <>
        <div ref={reactFlowWrapper} style={{width: '100vw', height: '70vh'}}>
            <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                onConnect={onConnect}
                onDrop={onDrop}
                onDragOver={onDragOver}
                onInit={setReactFlowInstance}
                nodeTypes={nodeTypes}
                proOptions={proOptions}
                defaultEdgeOptions={defaultEdgeOptions}
                connectionLineStyle={{ stroke: 'var(--connection-lines)' }}
                deleteKeyCode={['Backspace', 'Delete']}
            >
                <Background variant="dots" gap={16} size={1} color="var(--background-dots)" />
                <Controls />
                <MiniMap nodeColor="var(--node-bg)" />
            </ReactFlow>
        </div>
        </>
    )
}
