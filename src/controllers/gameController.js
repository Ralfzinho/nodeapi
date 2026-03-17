import pool from '../../db.js';

export const getGames = async(req, res ) => {
    try {
        const client = await pool.connect();
        const query = await client.query('SELECT * FROM public.game');
        res.status(200).json({ message: "Jogos obtidos com sucesso!", data: query.rows });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Erro ao obter jogos" });
    }  
};


export const getGame = async(req, res) => {
    const client = await pool.connect();
    const id = req.params.id;
    const query = await client.query('SELECT * FROM public.game WHERE id = $1', [id]);
    const game = query.rows[0];
    try {
        res.status(200).json({ message: "Jogo obtido com sucesso!", data: game});
    } catch (error) {
        console.log(query.rows[0]);
    }  
};

export const createGame = async(req, res) => {
    const client = await pool.connect();
    const game = req.body;
    try{
        const query = await client.query('INSERT INTO public.game(id, name, genre, release_date) VALUES($1, $2, $3, $4)',
             [game.id, game.name, game.genre, game.release_date]);
        res.status(201).json({ message: "Jogo criado com sucesso!", data: query.rows[0] });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Erro ao criar jogo" });
    }
};

export const updateGame = async(req, res) => {
    const client = await pool.connect();
    try {
        const gameId = req.params.id;
        const name = req.body.name;
        const genre = req.body.genre;
        const release_date = req.body.release_date;
        const query = await client.query('UPDATE public.game SET name=$1, genre=$2, release_date=$3 WHERE id=$4', [name, genre, release_date, gameId]);
        res.status(200).json({ message: "Jogo atualizado com sucesso!", data: query.rows[0] });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Erro ao atualizar jogo" });
    }
};

export const deleteGame = async(req, res) => {
    const client = await pool.connect();
    try {
        const game = req.params.id;
        const query = await client.query('DELETE FROM public.game WHERE id = $1', [game]);
        res.status(200).json({ message: "Jogo deletado com sucesso!" });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Erro ao deletar jogo" });
    } 
};