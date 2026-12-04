import { loadDocument } from "./loadDocument.js";
import { chunkDocument } from "./chunkDocument.js"
import { createEmbeddings } from "./createEmbeddings.js";
import { storeEmbeddings } from "./storeEmbeddings.js";

const filepath = "./src/docs/sam.txt";

const data = await loadDocument(filepath);

const chunks = chunkDocument(data);

const embeddings = await createEmbeddings(chunks);

await storeEmbeddings(filepath, chunks, embeddings);