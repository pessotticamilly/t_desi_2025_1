const crypto = require("crypto");

const { promisify } = require("util");
const scrypt = promisify(crypto.scrypt);

async function gerarHash(senha) {
    const salt = crypto.randomBytes(16);
    const hash = await scrypt(senha, salt, 64);
    return { salt, hash };
};

async function verificarHash(senha, { saltArmazenado, hashArmazenado }) {
    const novoHash = await scrypt(senha, saltArmazenado, 64);
    return crypto.timingSafeEqual(hashArmazenado, novoHash);
};

module.exports = {
    gerarHash,
    verificarHash
};