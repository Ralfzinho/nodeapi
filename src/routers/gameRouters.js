import express from 'express';
import { getGame, createGame, updateGame, deleteGame } from '../controllers/gameController.js';

const routers = express.Router();

routers.get("/games", getGame );

routers.post("/games", createGame );

routers.put("/games", updateGame );

routers.delete("/games", deleteGame );                  

export default routers;

