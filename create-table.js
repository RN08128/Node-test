import { sql } from "./DB.js";

sql`
CREATE TABLE videos (
    id TEXT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    duration INTEGER
);
`.then(() => {
    console.log("Tabela criada!")
});

// sql`Drop table if exists media`.then(() =>{
//     console.log("Deleted Table!");
// });
