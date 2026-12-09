const jwt = require('jsonwebtoken');
const usuariosModel = require('../models/usuariosModel');
const { criptografar } = require('../utils/security/criptografia');
const { gerarHash, verificarHash } = require('../utils/security/hash');

async function cadastrar(req, res) {
    try {
        const { cpf, nomeCompleto, dataNascimento, email, telefone, senha } = req.body;
        
        const { iv: cpfIv, tag: cpfTag, valorCriptografado: cpfCriptografado } = criptografar(cpf);
        const { salt, hash } = await gerarHash(senha);
        
        const dadosUsuario = { cpf: cpfCriptografado, cpfIv: cpfIv, cpfTag: cpfTag, nomeCompleto, dataNascimento, email, telefone, senhaSalt: salt, senhaHash: hash };
        
        const id = await usuariosModel.criar(dadosUsuario);

        return res.status(201).json({
            mensagem: "Usuário criado com sucesso",
            usuario: {
                id,
                nomeCompleto: nomeCompleto,
                email: email,
                tipo: "usuario"
            }
        });
    } catch(erro) {
        console.error("Erro ao cadastrar usuário:\n", erro);
        
        if(erro.code == "ER_DUP_ENTRY") {
            return res.status(409).json({
                erro: "E-mail ou telefone já cadastrados"
            });
        };

        return res.status(500).json({
            erro: "Erro interno ao cadastrar usuário"
        });
    };
};

async function login(req, res) {
    try {
        const { email, senha } = req.body;

        const usuario = await usuariosModel.buscarPorEmail(email);

        if(!usuario) {
            console.log("Primeiro IF")
            return res.status(401).json({
                erro: "E-mail ou senha incorretos"
            });
        };

        const senhaVerificada = await verificarHash(senha, { 
            saltArmazenado: usuario.senhaSalt, 
            hashArmazenado: usuario.senhaHash 
        });

        if(!senhaVerificada) {
            console.log("Segundo IF")
             return res.status(401).json({
                erro: "E-mail ou senha incorretos"
            });
        };

        const token = jwt.sign(
            { tipo: usuario.tipo }, 
            process.env.JWT_SECRET, 
            { 
                subject: String(usuario.id), 
                expiresIn: process.env.JWT_EXPIRES_IN 
            }
        );

        return res.status(200).json({
            mensagem: "Login feito com sucesso",
            token,
            usuario: {
                id: usuario.id,
                nomeCompleto: usuario.nomeCompleto,
                email: usuario.email,
                tipo: usuario.tipo
            }
        });
    } catch(erro) {
        console.error("Erro ao fazer login:\n", erro);

        return res.status(500).json({
            erro: "Erro interno ao fazer login"
        });
    };
};

module.exports = {
    cadastrar,
    login
};