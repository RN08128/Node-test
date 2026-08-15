import Fastify from "fastify";
import fastifyStatic from "@fastify/static";
import path from 'node:path';
import { fileURLToPath } from "node:url";
import { DatabasePostgres } from "./database-postgres.js";
// import { DatabaseMemory } from "./database-memory.js";

// const database = new DatabaseMemory();
const database = new DatabasePostgres();

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const fastify = Fastify();

fastify.register(fastifyStatic, {
    root: path.join(__dirname, 'public'),
    prefix: '/',
});

// POST http://localhost:3333/videos
// PUT http://localhost:3333/videos/ID

fastify.get("/", async (request, reply) => {
    return reply.sendFile("index.html")
});

//ROUTE PARAMETER
fastify.post("/videos", async (request, reply) => {
    const { title, description, duration } = request.body;

    await database.create({
        title,
        description,
        duration
    });

    // database.create(request.body);

    return reply.status(201).send();
});

fastify.get("/videos", async (request) => {
    const search = request.query.search;

    const videos = await database.list(search);

    return videos;
})

fastify.put("/videos/:id", async (request, reply) => {
    const videoID = request.params.id;
    const { title, description, duration } = request.body;

    await database.update(videoID, {
        title,
        description,
        duration
    });

    return reply.status(204).send();
})

fastify.delete("/videos/:id", () => {
    return "Hello Friend!"
})

fastify.listen({
    host: "0.0.0.0",
    port: process.env.PORT ?? 3333, 
});