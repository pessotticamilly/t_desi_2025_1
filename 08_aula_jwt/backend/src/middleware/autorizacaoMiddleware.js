function autorizacao(...tiposPermitidos) {
    return (req, res, next) => {
        if(!tiposPermitidos.includes(req.usuario.tipo)) {
            return res.status(403).json({
                erro: "Você não possui permissão para realizar esta operação"
            });
        };

        next();
    };
};

module.exports = autorizacao;