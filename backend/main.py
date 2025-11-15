# main.py

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Any

# --- Data Models ---
# These models tell FastAPI what kind of data to expect in the request body.
# This provides automatic validation and makes the code cleaner.

class Node(BaseModel):
    id: str
    type: str
    position: Dict[str, float]
    data: Dict[str, Any]
    width: int | None = None
    height: int | None = None

class Edge(BaseModel):
    id: str
    source: str
    target: str
    sourceHandle: str | None = None
    targetHandle: str | None = None

class Pipeline(BaseModel):
    nodes: List[Node]
    edges: List[Edge]

# --- FastAPI App Initialization ---

app = FastAPI()

# --- CORS Middleware ---
# This is crucial! It allows your frontend (running on localhost:3000)
# to make requests to your backend (running on localhost:8000).
# Without this, the browser would block the request for security reasons.

origins = [
    "http://localhost:3000",
    "http://localhost:3001",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- Helper Function for DAG Check ---

def is_dag(nodes: List[Node], edges: List[Edge]) -> bool:
    """
    Checks if the given graph of nodes and edges is a Directed Acyclic Graph (DAG).
    It uses a Depth-First Search (DFS) algorithm to detect cycles.
    """
    # 1. Create an adjacency list to represent the graph
    adj = {node.id: [] for node in nodes}
    for edge in edges:
        adj[edge.source].append(edge.target)

    # 2. Initialize sets to track the state of each node during DFS
    visiting = set()  # Nodes currently in the recursion stack for the current DFS path
    visited = set()   # Nodes that have been completely visited (all descendants explored)

    # 3. Define the DFS function
    def dfs(node_id):
        visiting.add(node_id) # Mark node as currently being visited

        for neighbor in adj.get(node_id, []):
            if neighbor in visiting:
                # If we encounter a node that's already in the current visiting path,
                # we have found a cycle.
                return False
            if neighbor not in visited:
                if not dfs(neighbor): # Recursively call DFS on the neighbor
                    return False
        
        # Once we've explored all neighbors, remove the node from the visiting set
        # and add it to the fully visited set.
        visiting.remove(node_id)
        visited.add(node_id)
        return True

    # 4. Iterate through all nodes to handle disconnected graphs
    for node in nodes:
        if node.id not in visited:
            if not dfs(node.id):
                return False # A cycle was found

    return True # No cycles were found

# --- API Endpoints ---

@app.get('/')
def read_root():
    return {'Ping': 'Pong'}

# We use @app.post now because the frontend is sending data
@app.post('/pipelines/parse')
def parse_pipeline(pipeline: Pipeline):
    """
    Receives a pipeline from the frontend, analyzes it, and returns the results.
    """
    num_nodes = len(pipeline.nodes)
    num_edges = len(pipeline.edges)
    
    # Call our helper function to check for cycles
    is_pipeline_dag = is_dag(pipeline.nodes, pipeline.edges)

    return {
        'num_nodes': num_nodes,
        'num_edges': num_edges,
        'is_dag': is_pipeline_dag,
    }