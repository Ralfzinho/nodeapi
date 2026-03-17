import express from 'express';
import { getGame, createGame, updateGame, deleteGame, getGames } from '../controllers/gameController.js';

const routers = express.Router();

routers.get("/games", getGames );

routers.get("/games/:id", getGame );

routers.post("/games", createGame );

routers.put("/games/:id", updateGame );

routers.delete("/games/:id", deleteGame );                  

export default routers;

