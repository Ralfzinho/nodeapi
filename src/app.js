import express from 'express'; 
import userRouters from './routers/userRouters.js';
import gameRouters from './routers/gameRouters.js';

const app = express();

app.use(express.json());
app.use('/api', userRouters);
app.use('/api', gameRouters);   

export default app;