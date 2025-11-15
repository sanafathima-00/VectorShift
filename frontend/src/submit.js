// Component for submitting the pipeline to the backend
import { useStore } from './store';
import './submit.css';

// Selector to get nodes and edges from store
const selector = (state) => ({
  nodes: state.nodes,
  edges: state.edges,
});

export const SubmitButton = () => {
  // Get nodes and edges from store
  const { nodes, edges } = useStore(selector);

  // Handler for submit button click
  const handleSubmit = async () => {
    // Prepare pipeline data
    const pipelineData = {
      nodes,
      edges,
    };

    try {
      // Send data to backend API
      const response = await fetch('http://127.0.0.1:8000/pipelines/parse', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(pipelineData),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      // Parse backend response
      const result = await response.json();

      // Display analysis result
      const dagMessage = result.is_dag ? 'Your pipeline is valid (it is a DAG).' : 'Your pipeline is invalid (it contains a loop).';
      const alertMessage = `
        Pipeline Analysis Complete!
        ---------------------------------
        Number of Nodes: ${result.num_nodes}
        Number of Edges: ${result.num_edges}
        Status: ${dagMessage}
      `;
      alert(alertMessage);

    } catch (error) {
      // Handle errors
      console.error("Failed to submit pipeline:", error);
      alert(`Error: Could not connect to the backend. Please make sure the server is running.\n\n${error.message}`);
    }
  };

  return (
    <div className="submit-container">
      <button className="submit-button" onClick={handleSubmit}>
        Submit
      </button>
    </div>
  );
};
