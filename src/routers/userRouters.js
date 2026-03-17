import express from 'express';
import { getUser, createUser, updateUser, deleteUser, getUsers, getUserRestrictions } from '../controllers/userController.js';

const routers = express.Router();

routers.get("/users", getUsers );

routers.get("/users/:id", getUser );

routers.get("/users/:id/restrictions", getUserRestrictions );

routers.post("/users", createUser );

routers.put("/users/:id", updateUser );

routers.delete("/users/:id", deleteUser );                  

export default routers;

