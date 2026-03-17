import pool from '../../db.js';

export const getUsers = async(req, res) => {
    try {
        const client = await pool.connect();
        const query = await client.query('SELECT * FROM public.user');
        res.status(200).json({ message: "Usuários obtidos com sucesso!", data: query.rows });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Erro ao obter usuários" });
    }
};

export const getUser = async(req, res) => {
    const client = await pool.connect();
    const id = req.params.id;
    const query = await client.query('SELECT * FROM public.user WHERE id = $1', [id]);
    const user = query.rows[0];
    try {
        res.status(200).json({ message: "Usuário obtido com sucesso!", data: user});
    } catch (error) {
        console.log(query.rows[0]);
    }
    
    
}

export const createUser = async(req, res) => {
        const client = await pool.connect();
        const user = req.body;
    try {
        const query = await client.query('INSERT INTO public.user(id, name, email, senha) VALUES($1, $2, $3, $4)' , 
        [user.id, user.name, user.email, user.senha]);
        res.status(201).json({ message: "Usuário criado com sucesso!", data: query.rows[0] });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Erro ao criar usuário" });
    }
};

export const updateUser = async(req, res) => {
    const client = await pool.connect();
    try {
        const userId = req.params.id;
        const name = req.body.name;
        const email = req.body.email;
        const birthdate = req.body.birthdate;
        const query = await client.query('UPDATE public.user SET name=$1, email=$2, birthdate=$3 WHERE id=$4', [name, email, birthdate, userId]);
        res.status(200).json({ message: "Usuário atualizado com sucesso!", data: query.rows[0] });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Erro ao atualizar usuário" });
    }
};

export const deleteUser = async(req, res) => {
    const client = await pool.connect();
    try {
        const user = req.params.id;
        const query = await client.query('DELETE FROM public.user WHERE id = $1', [user]);
        res.status(204).json({ message: "Usuário excluído com sucesso!" });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Erro ao excluir usuário" });
    }
};  


function calcularIdade(dataNascimento) {
    const hoje = new Date();
    const nascimento = new Date(dataNascimento);
    let idade = hoje.getFullYear() - nascimento.getFullYear();
    const mes = hoje.getMonth() - nascimento.getMonth();
    if (mes < 0 || (mes === 0 && hoje.getDate() < nascimento.getDate())) {
        idade--;
    }
    return idade;
}  

export const getUserRestrictions = async(req, res) => {
    const client = await pool.connect();
    try {
        const userId = req.params.id;
        const query = await client.query('SELECT birthdate FROM public.user WHERE id = $1', [userId]);
        const dadosuser = query.rows[0];
        if (!dadosuser) {
            return res.status(404).json({ message: "Usuário não encontrado" });
        }
        if (!dadosuser.birthdate) {
            return res.status(400).json({ message: "Data de nascimento não informada para o usuário" });
        }
        const idade = calcularIdade(dadosuser.birthdate);
        if (idade < 18) {
            return res.status(403).json({ message: "Usuário é menor de idade e não tem acesso a determinados recursos" });
        }   else {
            return res.status(200).json({ message: "Usuário é maior de idade e tem acesso a todos os recursos" });
        }
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Erro ao verificar restrições do usuário" });
    }
};