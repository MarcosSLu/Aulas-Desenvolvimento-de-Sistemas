const useModel = require('../models/userModel');

const createUser = (req, res) => {
    //Aqui, os dados do usuário seriam processados e salvos
    const newUser = req.body //Simula salvar os dados
    res.send(`Usuário ${newUser.name} criado com sucesso!`);

    module.exports = {
        createUser
    }
}

