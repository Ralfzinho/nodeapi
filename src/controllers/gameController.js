export const getGame = (req, res) => {
    try {
        res.status(200).send({ message: "Lista de jogos" });
    } catch (error) {
        res.status(500).send({ message: "Erro ao obter jogos" });
    }
};

export const createGame = (req, res) => {
    try {
        res.status(201).send({ message: "Jogo criado com sucesso!" });
    } catch (error) {
        res.status(500).send({ message: "Erro ao criar jogo" });
    }
};

export const updateGame = (req, res) => {
    try {
        res.status(200).send({ message: "Jogo atualizado com sucesso!" });
    } catch (error) {
        res.status(500).send({ message: "Erro ao atualizar jogo" });
    }
};

export const deleteGame = (req, res) => {
    try {
        res.status(204).send({ message: "Jogo excluído com sucesso!" });
    } catch (error) {
        res.status(500).send({ message: "Erro ao excluir jogo" });
    }
};  