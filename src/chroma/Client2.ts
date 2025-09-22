import { ChromaClient, OpenAIEmbeddingFunction } from "chromadb";

const embedder = new OpenAIEmbeddingFunction({
  openai_api_key: process.env.OPENAI_API_KEY as string,
  openai_model: 'text-embedding-3-small'
});


const client = new ChromaClient({
    path: 'http://localhost:8000'
});


async function main(){
    const res = await client.createCollection({
        name: 'data-test2'
    })
    console.log(res);
}

async function addData() {
    const collection = await client.getCollection({
        name: 'data-test2',
        embeddingFunction: embedder,
    });
    const result = await collection.add({
        ids: ["id0"],
        documents: ["Here is my entry"],
        // embeddings: [[0.1, 0.2]]   // array of array, not flat array
    });
}

// main();
addData();