let carrinho = [];
let descontoJaAplicado = false;
let aulasConcluidas = 0;

let cursos = [
    {
        id: 1,
        titulo: "HTML5 e CSS3 para iniciantes",
        instrutor: "Flávia Martins",
        preco: 150.00,
        idBotao: "btn-curso-1",
        idPreco: "preco-1"
    },
    {
        id: 2,
        titulo: "JavaScript Moderno",
        instrutor: "Kauâ Antônio",
        preco: 200.00,
        idBotao: "btn-curso-2",
        idPreco: "preco-2"
    },
    {
        id: 3,
        titulo: "React JS Avançado",
        instrutor: "Davidson Cupertino",
        preco: 250.00,
        idBotao: "btn-curso-3",
        idPreco: "preco-3"
    }
];

function abrirCarrinho() {
    let carrinhoLateral = document.getElementById("carrinho-lateral");
    let fundoCarrinho = document.getElementById("fundo-carrinho");

    carrinhoLateral.classList.add("aberto");
    fundoCarrinho.classList.add("ativo");
    document.body.classList.add("carrinho-aberto");
}

function fecharCarrinho() {
    let carrinhoLateral = document.getElementById("carrinho-lateral");
    let fundoCarrinho = document.getElementById("fundo-carrinho");

    carrinhoLateral.classList.remove("aberto");
    fundoCarrinho.classList.remove("ativo");
    document.body.classList.remove("carrinho-aberto");
}

function adicionarAoCarrinho(idCurso) {
    let cursoEncontrado = cursos.find(function (curso) {
        return curso.id === idCurso;
    });

    carrinho.push(cursoEncontrado);
    aulasConcluidas++;

    let botao = document.getElementById(cursoEncontrado.idBotao);
    botao.innerText = "Adicionado ao carrinho";
    botao.disabled = true;
    botao.style.backgroundColor = "#28a745";

    let mensagemFeedback = document.getElementById("mensagem-feedback");
    mensagemFeedback.innerText = "Curso adicionado com sucesso";
    mensagemFeedback.style.color = "#28a745";

    atualizarCarrinho();
    atualizarProgresso();

    setTimeout(function () {
        mensagemFeedback.innerText = "";
    }, 3000);
}

function atualizarCarrinho() {
    let contadorCarrinho = document.getElementById("contador-carrinho");
    let totalItens = document.getElementById("total-itens");
    let listaCarrinho = document.getElementById("lista-carrinho");
    let totalCarrinho = document.getElementById("total-carrinho");
    let botaoComprar = document.getElementById("btn-comprar");

    contadorCarrinho.innerText = carrinho.length + " item(ns)";
    totalItens.innerText = carrinho.length;
    botaoComprar.disabled = carrinho.length === 0;

    if (carrinho.length === 0) {
        listaCarrinho.innerHTML = `
            <li class="carrinho-vazio">
                <strong>Seu carrinho está vazio</strong>
                <span>Adicione um curso para continuar.</span>
            </li>
        `;
        totalCarrinho.innerText = "0.00";
        return;
    }

    let itensHtml = carrinho.map(function (curso) {
        return `
        <li class="item-carrinho">
            <div class="info-carrinho">
                <strong>${curso.titulo}</strong>
                <span>${curso.instrutor}</span>
                <p>R$ ${curso.preco.toFixed(2)}</p>
            </div>

            <button class="btn-remover" onclick="removerDoCarrinho(${curso.id})">
                X
            </button>
        </li>
    `;
    });

    listaCarrinho.innerHTML = itensHtml.join("");

    let total = 0;

    carrinho.forEach(function (curso) {
        total = total + curso.preco;
    });

    totalCarrinho.innerText = total.toFixed(2);
}

function aplicarDesconto() {
    if (descontoJaAplicado) {
        return;
    }

    cursos.forEach(function (curso) {
        curso.preco = curso.preco * 0.90;

        let elementoPreco = document.getElementById(curso.idPreco);

        if (elementoPreco) {
            elementoPreco.innerText = "R$ " + curso.preco.toFixed(2);
        }
    });

    descontoJaAplicado = true;

    let botaoDesconto = document.getElementById("btn-desconto");
    botaoDesconto.innerText = "Cupom Aplicado!";
    botaoDesconto.disabled = true;

    let mensagemFeedback = document.getElementById("mensagem-feedback");
    mensagemFeedback.innerText = "Desconto de 10% aplicado em todos os cursos!";
    mensagemFeedback.style.color = "#0056b3";

    atualizarCarrinho();
}

function comprarCursos() {
    let mensagemFeedback = document.getElementById("mensagem-feedback");

    if (carrinho.length === 0) {
        mensagemFeedback.innerText = "Adicione pelo menos um curso ao carrinho.";
        mensagemFeedback.style.color = "#dc3545";
        return;
    }

    mensagemFeedback.innerText = "Compra finalizada com sucesso!";
    mensagemFeedback.style.color = "#28a745";
    fecharCarrinho();
}

function removerDoCarrinho(idCurso) {
    let posicao = carrinho.findIndex(function (curso) {
        return curso.id === idCurso;
    });

    if (posicao !== -1) {
        let cursoRemovido = carrinho[posicao];

        carrinho.splice(posicao, 1);
        aulasConcluidas--;

        let botao = document.getElementById(cursoRemovido.idBotao);
        botao.innerText = "Adicionar ao carrinho";
        botao.disabled = false;
        botao.style.backgroundColor = "#007bff";

        atualizarCarrinho();
        atualizarProgresso();
    }
}

document.addEventListener("keydown", function (evento) {
    if (evento.key === "Escape") {
        fecharCarrinho();
    }
});

function atualizarProgresso(){
    let contadorAulas = document.getElementById("aulas-concluidas");
    let barraDeProgresso = document.getElementById("progresso");

    contadorAulas.textContent = aulasConcluidas;

    let porcentagem = (aulasConcluidas /cursos.length) * 100;
    barraDeProgresso.style.width = porcentagem + "%";
}

let titulo = document.getElementById("titulo-plataforma");
let busca = document.getElementById("busca-aula");
let primeiroBotao = document.querySelector(".card-curso button");
let primeiroCard = document.querySelector(".card-curso");
let cards = document.querySelectorAll(".card-curso");

titulo.textContent = "Vitrine de Cursos";
busca.placeholder = "Pesquisar conteúdo";
primeiroBotao.textContent = "Adicionar ao carrinho";
primeiroCard.classList.add("destaque");

cards.forEach(function (card) {
    card.classList.add("card-interativo");
});

busca.addEventListener("input", function () {
    let textoBusca = busca.value.toLowerCase();

    cards.forEach(function (card) {
        let tituloCurso = card.querySelector("h2").textContent.toLowerCase();
        let instrutorCurso = card.querySelector(".instrutor").textContent.toLowerCase();
        let cursoEncontrado = tituloCurso.includes(textoBusca) || instrutorCurso.includes(textoBusca);

        if (cursoEncontrado) {
            card.style.display = "flex";
        } else {
            card.style.display = "none";
        }
    });
});

atualizarProgresso();
atualizarCarrinho();
