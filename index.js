// Import du framework Express pour l'utiliser
import express from "express";

const app = express();
const PORT = 3000;

// Permet de lancer réellement l'application sur le port definit
app.listen(PORT, () => {
    console.log(`Listening on ${PORT}, visit http://localhost:${PORT} ...`);
})