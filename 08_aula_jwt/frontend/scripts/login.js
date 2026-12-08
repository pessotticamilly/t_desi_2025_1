async function setToken(){
    const resposta = await fetch("http://localhost:3033/auth/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            email,
            senha
        })
    });
    const dados = await resposta.json();

    if (resposta.ok) {
        localStorage.setItem("token", dados.token);
    };
};

async function getToken(){
    const token = localStorage.getItem("token");
    const resposta = await fetch("http://localhost:3033/livros", {
        method: "GET",
        headers: {
            "Authorization": `Bearer ${token}`
        }
    });
    const livros = await resposta.json();

    console.log(livros);
};