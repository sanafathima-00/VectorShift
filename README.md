# Frontend Technical Assessment

This project is a frontend technical assessment that demonstrates building a pipeline builder application using React and ReactFlow. The application allows users to create and visualize pipelines composed of various nodes, and it includes a backend service to parse and validate the pipelines, ensuring they form a Directed Acyclic Graph (DAG).

## Tech Stack

### Frontend
- **React**: A JavaScript library for building user interfaces.
- **ReactFlow**: A library for building node-based UIs, such as flowcharts or diagrams.
- **Create React App**: A build setup for React applications.

### Backend
- **FastAPI**: A modern, fast web framework for building APIs with Python 3.7+ based on standard Python type hints.
- **Pydantic**: Data validation and settings management using Python type annotations.

## Project Structure

```
frontend_technical_assessment/
├── backend/
│   └── main.py          # FastAPI backend server
├── frontend/
│   ├── public/          # Static assets
│   ├── src/
│   │   ├── nodes/       # Custom node components
│   │   ├── App.js       # Main React component
│   │   └── ...          # Other React components and styles
│   ├── package.json     # Frontend dependencies and scripts
│   ├── .gitignore       # Frontend-specific ignore rules
│   └── README.md        # Frontend-specific documentation
├── .gitignore           # Project-wide ignore rules
└── README.md            # This file
```

## Setup Instructions

### Prerequisites
- Node.js (version 14 or higher)
- Python (version 3.7 or higher)
- npm or yarn

### Backend Setup
1. Navigate to the backend directory:
   ```
   cd frontend_technical_assessment/backend
   ```

2. Create a virtual environment (recommended):
   ```
   python -m venv venv
   ```

3. Activate the virtual environment:
   - On Windows:
     ```
     venv\Scripts\activate
     ```
   - On macOS/Linux:
     ```
     source venv/bin/activate
     ```

4. Install the required dependencies:
   ```
   pip install fastapi uvicorn pydantic
   ```

5. Run the backend server:
   ```
   uvicorn main:app --reload --host 0.0.0.0 --port 8000
   ```

The backend will be running at `http://localhost:8000`.

### Frontend Setup
1. Navigate to the frontend directory:
   ```
   cd frontend_technical_assessment/frontend
   ```

2. Install the dependencies:
   ```
   npm install
   ```

3. Start the development server:
   ```
   npm start
   ```

The frontend will be running at `http://localhost:3000`.

## Usage

1. Open your browser and go to `http://localhost:3000`.
2. Use the toolbar to add different types of nodes to the canvas (e.g., input, output, LLM, HTTP, etc.).
3. Drag and drop nodes to position them on the canvas.
4. Connect nodes by dragging from the output handle of one node to the input handle of another.
5. Click the "Submit" button to send the pipeline to the backend for validation.
6. The backend will analyze the pipeline and return information about the number of nodes, edges, and whether the pipeline forms a valid DAG.

## API Endpoints

### Backend API

- `GET /`: Health check endpoint that returns `{"Ping": "Pong"}`.
- `POST /pipelines/parse`: Accepts a pipeline object and returns analysis results including node count, edge count, and DAG validation.

#### Pipeline Object Structure
```json
{
  "nodes": [
    {
      "id": "string",
      "type": "string",
      "position": {"x": number, "y": number},
      "data": {},
      "width": number | null,
      "height": number | null
    }
  ],
  "edges": [
    {
      "id": "string",
      "source": "string",
      "target": "string",
      "sourceHandle": "string" | null,
      "targetHandle": "string" | null
    }
  ]
}
```

#### Response
```json
{
  "num_nodes": number,
  "num_edges": number,
  "is_dag": boolean
}
```

## Features

- **Node-based Pipeline Builder**: Create complex workflows by connecting different types of nodes.
- **DAG Validation**: Ensure pipelines are acyclic to prevent infinite loops.
- **Real-time Visualization**: See your pipeline structure as you build it.
- **Custom Node Types**: Support for various node types like input, output, LLM, HTTP requests, conditionals, etc.
- **Responsive UI**: Works on different screen sizes.

## Development

### Running Tests
In the frontend directory:
```
npm test
```

### Building for Production
In the frontend directory:
```
npm run build
```

This will create a `build` folder with optimized production files.

## Contributing

1. Fork the repository.
2. Create a feature branch.
3. Make your changes.
4. Run tests to ensure everything works.
5. Submit a pull request.

## License

This project is for educational purposes as part of a technical assessment.
