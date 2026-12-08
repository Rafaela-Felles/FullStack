const db = require("../config/database.js");
const crypto = require("../utils/cripto.js");

const cadastrar = async ({ nome, email, senha, isadmin }) => {
    const senhaHash = crypto.gerarHash(senha);

    const [resultado] = await db.query("INSERT INTO usuarios VALUES (DEFAULT, ?, ?, ?, ?, DEFAULT)",
        [nome, email, senhaHash, isadmin]
    );

    return {
        id: resultado.insertId,
        nome,
        email,
        isadmin
    };

}


const login = async ({ email, senha }) => {
    const [linha] = await db.query("SELECT * FROM usuarios WHERE email = ?", [email]);

    //if(linha,lenght() == 0) {
    //          return [];
    //      } else {
    //          if(cripto.verificarSenha(senha, linha[0].senha) == true) {
    //              delete linha[0].senha
    //              return linha;
    //          } else {
    //              return [];
    //         }
    //     }
    if (linha.length === 0 || crypto.verificarSenha(senha, linha[0].senha) == false) {
        return [];
    } else {
        delete linha[0].senha;
        return linha;
    }

};


module.exports = {
    cadastrar,
    login
}