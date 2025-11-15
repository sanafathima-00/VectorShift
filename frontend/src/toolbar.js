// Component for the pipeline toolbar with draggable nodes
import { DraggableNode } from './draggableNode';
import './toolbar.css';
import logo from './assets/logo.svg';

export const PipelineToolbar = () => {
  return (
    <div className="pipeline-toolbar">
      <div className="toolbar-header">
        <img src={logo} alt="VectorShift Logo" className="toolbar-logo" />
        <h1 className="toolbar-heading">VectorShift</h1>
      </div>
      <div className="toolbar-nodes">
        <DraggableNode type='customInput' label='Input' />
        <DraggableNode type='text' label='Text' />
        <DraggableNode type='llm' label='LLM' />
        <DraggableNode type='customOutput' label='Output' />
        <DraggableNode type='schedule' label='Schedule' />
        <DraggableNode type='email' label='Notification' />
        <DraggableNode type='form' label='Form' />
        <DraggableNode type='dashboard' label='Dashboard' />
        <DraggableNode type='http' label='HTTP' />
        <DraggableNode type='ifelse' label='If/Else' />
      </div>
    </div>
  );
};
