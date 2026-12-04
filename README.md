## Basic RAG Project

1. Create our knowledge base (some .txt files)
2. Document Loading
3. Chunking
4. Create Embeddings
5. Store the embedding into out vector DB
6. Create query 
7. Create Embeddings
8. Retrive relevant chunks from vector DB
9. Pass the chunks and query into LLM
10. Generate the final response for our query


1. Setup the Qdrant account
2. Create a Cluster
3. Setup the project - empty repo
4. npm init
5. Create .env file and paste the QDRANT_API_KEY and QDRANT_HOST here 
6. git init and add a gitignore file 
7. npm install @qdrant/js-client-rest
8. Connect to Qdrant Cloud
9. npm i -D @types/node 
10. Add node type in tsconfig
11. Creating a collection which is named items
12. building points array out of data 
13. Upsert points to the collection
14. npm install dotenv and add import "dotenv/config" into indexing.ts
15. Run the code and you should see the collection getting updated