import { Pinecone } from "@pinecone-database/pinecone";

const pc = new Pinecone({
  apiKey: process.env.PINECONE_API_KEY as string
});

const indexName = 'developer-quickstart-js';

// vector DB has...

// string value 
// embedding 

// metadata - more info 

type CoolType = {
    coolness: number;
    reference: string;
}

async function createNamespace(){
    const index = getIndex();
    const namespace = index.namespace('cool-namespace');
} 
function getIndex(){
    const index = pc.index<CoolType>(indexName)
    return index;
}

function generateNumberArray(length: number) {
    return Array.from({ length }, () => Math.random());
}

async function upsertVectors() {
    const embedding = generateNumberArray(1536);
    const index = getIndex(); 

    const upsertResult = await index.upsert([
        {
            id: 'id-1',
            values: embedding,
            metadata: {
                coolness: 3,
                reference: 'asdf'
            }
        }
    ])
}
async function queryVectors() {
    const index = getIndex(); 
    const res = await index.query({
        id: 'id-1',
        topK: 1,
        includeMetadata: true,
    });
    console.log(res);
}
async function createIndex() {
    const res = await pc.createIndex({
      name: indexName,
      dimension: 1536,
      metric: 'cosine',
      spec: {
        serverless: {
            cloud: 'aws',
            region: 'us-east-1',
        }
      }
    });
}
async function listIndexes() {
    const res = await pc.listIndexes();
    console.log(res);
}

async function main() {
    //await upsertVectors();
    await queryVectors();
}

main();
//listIndexes();