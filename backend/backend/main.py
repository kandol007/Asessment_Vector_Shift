from fastapi import FastAPI
from pydantic import BaseModel
from typing import List, Any
import networkx as nx
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# Allow CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class PipelineData(BaseModel):
    nodes: List[Any]
    edges: List[Any]

@app.get('/')
def read_root():
    return {'Ping': 'Pong'}

@app.post('/pipelines/parse')
def parse_pipeline(pipeline: PipelineData):
    G = nx.DiGraph()
    
    # Add nodes
    for node in pipeline.nodes:
        G.add_node(node['id'])
    
    # Add edges
    for edge in pipeline.edges:
        G.add_edge(edge['source'], edge['target'])
    
    num_nodes = G.number_of_nodes()
    num_edges = G.number_of_edges()
    is_dag = nx.is_directed_acyclic_graph(G)
    
    return {
        'num_nodes': num_nodes,
        'num_edges': num_edges,
        'is_dag': is_dag
    }
