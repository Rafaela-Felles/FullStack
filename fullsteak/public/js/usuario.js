
const formLogin = document.getElementById('formLogin');
const email = document.getElementById('email');
const senha = document.getElementById('senha');
const mensagem = document.getElementById('mensagem');

formLogin.addEventListener('submit', async (evento) => {
    evento.preventDefault();

    const dadosUsuario = {
        email: email.value.trim(),
        senha: senha.value
    };

    try {
        const resposta = await fetch('/api/usuario/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(dadosUsuario)
        });

        const resultado = await resposta.json();

        if (!resposta.ok) {
            throw new Error(resultado.info || 'Erro ao realizar login.');
        }

        mensagem.textContent = 'Login realizado com sucesso!';
        mensagem.className = 'sucesso';

        window.location.href = '/index.html';

    } catch (erro) {
        mensagem.textContent = erro.message;
        mensagem.className = 'erro';
    }
});
