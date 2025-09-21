from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from dag import is_dag

app = FastAPI()
origins = ["http://localhost:3000"]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,      
    allow_credentials=True,
    allow_methods=["*"],           
    allow_headers=["*"],            
)

@app.get('/')
def read_root():
    return {'Ping': 'Pong'}

@app.post('/pipelines/parse')
async def parse_pipeline(request: Request):
    data = await request.json() 

    # Create Adjacency List
    adjList = {}
    for node in data['nodes']:
        adjList[node['id']] = []
    for edge in data['edges']:
        adjList[edge['source']].append(edge['target'])
    
    # Check for DAG
    dag = is_dag(adjList)

    return {
        "is_dag" : dag,
        "num_nodes" : len(data['nodes']),
        "num_edges" : len(data['edges'])
    }