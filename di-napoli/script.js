// . DADOS DO CARDÁPIO
// Cada objeto representa uma pizza: nome, categoria e ingredientes.
const pizzas = [
    {"nome": "Abobrinha", "categoria": "Vegetarianas", "ingredientes": "Muçarela, abobrinha, requeijão, parmesão"},
    {"nome": "Alho", "categoria": "Vegetarianas", "ingredientes": "Muçarela, salpicado de alho"},
    {"nome": "Alho Poró", "categoria": "Vegetarianas", "ingredientes": "Muçarela, alho-poró"},
    {"nome": "Aliche", "categoria": "Especiais", "ingredientes": "Muçarela, aliche, tomate fatiado"},
    {"nome": "Atum", "categoria": "Tradicionais", "ingredientes": "Muçarela, atum, cebola, tomate"},
    {"nome": "Bacalhau", "categoria": "Premium", "ingredientes": "Bacalhau, muçarela, parmesão"},
    {"nome": "Bacon", "categoria": "Tradicionais", "ingredientes": "Muçarela, bacon"},
    {"nome": "Baiana", "categoria": "Especiais", "ingredientes": "Calabresa moída, pimenta, azeitonas pretas picadas, cebola, muçarela"},
    {"nome": "Bâmbola", "categoria": "Especiais", "ingredientes": "Muçarela, requeijão, champignon, calabresa"},
    {"nome": "Banana", "categoria": "Doces", "ingredientes": "Banana, doce de leite e canela"},
    {"nome": "Banana com Bacon", "categoria": "Especiais", "ingredientes": "Banana, requeijão, bacon"},
    {"nome": "Berinjela", "categoria": "Especiais", "ingredientes": "Berinjela apimentada, tomate fatiado, cebola, muçarela, bacon, alho"},
    {"nome": "Brócolis", "categoria": "Vegetarianas", "ingredientes": "Brócolis, requeijão"},
    {"nome": "Brócolis Especial", "categoria": "Vegetarianas", "ingredientes": "Brócolis, creme, muçarela"},
    {"nome": "Calabresa com Bacon", "categoria": "Tradicionais", "ingredientes": "Muçarela, calabresa, cebola, bacon"},
    {"nome": "Calabresa com Muçarela", "categoria": "Tradicionais", "ingredientes": "Muçarela, calabresa fatiada, cebola"},
    {"nome": "Camarão", "categoria": "Premium", "ingredientes": "Camarão à moda, requeijão, parmesão"},
    {"nome": "Carne Seca", "categoria": "Especiais", "ingredientes": "Muçarela, carne seca, requeijão, cebola"},
    {"nome": "Cebola", "categoria": "Vegetarianas", "ingredientes": "Cebola refogada, muçarela, alho"},
    {"nome": "Champignon", "categoria": "Vegetarianas", "ingredientes": "Champignon, requeijão"},
    {"nome": "Chocolate", "categoria": "Doces", "ingredientes": "Chocolate"},
    {"nome": "Chocolate Branco", "categoria": "Doces", "ingredientes": "Chocolate branco"},
    {"nome": "Cinco Queijos", "categoria": "Especiais", "ingredientes": "Ricota, gorgonzola, provolone, muçarela, requeijão"},
    {"nome": "Cuba", "categoria": "Especiais", "ingredientes": "Pêssego, figo, abacaxi, lombo, requeijão"},
    {"nome": "Da Nonna", "categoria": "Vegetarianas", "ingredientes": "Berinjela apimentada, alcaparras, muçarela"},
    {"nome": "Di Napoli", "categoria": "Especiais", "ingredientes": "Muçarela, calabresa moída, presunto, lombo, bacon, requeijão"},
    {"nome": "Do Mestre", "categoria": "Vegetarianas", "ingredientes": "Muçarela, tomate seco, champignon, requeijão"},
    {"nome": "Dois Queijos", "categoria": "Vegetarianas", "ingredientes": "Muçarela, requeijão"},
    {"nome": "Don Cacau", "categoria": "Especiais", "ingredientes": "Muçarela, ricota, lombo, ervilha, requeijão, manjericão"},
    {"nome": "Don Carlo Olivata", "categoria": "Vegetarianas", "ingredientes": "Muçarela, azeitona preta picada, parmesão"},
    {"nome": "Don Luigi", "categoria": "Especiais", "ingredientes": "Atum, requeijão, champignon"},
    {"nome": "Don Mauricio", "categoria": "Vegetarianas", "ingredientes": "Muçarela, milho, requeijão, manjericão, alho"},
    {"nome": "Don Paolo", "categoria": "Especiais", "ingredientes": "Muçarela, tomate, aliche, parmesão"},
    {"nome": "Don Tieni", "categoria": "Especiais", "ingredientes": "Muçarela, palmito, ovo, bacon, cebola"},
    {"nome": "Empadão", "categoria": "Especiais", "ingredientes": "Frango, palmito, ervilha, ovo, azeitonas pretas picadas, muçarela"},
    {"nome": "Escarola com Aliche", "categoria": "Especiais", "ingredientes": "Muçarela, escarola, cebola, aliche, salpicado de alho"},
    {"nome": "Escarola com Bacon", "categoria": "Especiais", "ingredientes": "Muçarela, escarola, cebola, alho, bacon"},
    {"nome": "Espinafre", "categoria": "Especiais", "ingredientes": "Presunto, creme de espinafre, muçarela, parmesão"},
    {"nome": "Frango", "categoria": "Tradicionais", "ingredientes": "Frango desfiado, cebola, requeijão"},
    {"nome": "Frango com Creme de Milho", "categoria": "Especiais", "ingredientes": "Frango desfiado, creme de milho, muçarela"},
    {"nome": "Frango com Milho", "categoria": "Tradicionais", "ingredientes": "Frango, milho, requeijão, muçarela"},
    {"nome": "Gorgonzola", "categoria": "Vegetarianas", "ingredientes": "Gorgonzola, molho de tomate, orégano, azeitona"},
    {"nome": "Gorgonzola Especial", "categoria": "Especiais", "ingredientes": "Gorgonzola, alcaparra"},
    {"nome": "Havaí Frutas", "categoria": "Especiais", "ingredientes": "Pêssego, figo, abacaxi, requeijão"},
    {"nome": "Italiana", "categoria": "Vegetarianas", "ingredientes": "Muçarela, tomate seco, escarola"},
    {"nome": "Italiana com Muçarela de Búfala", "categoria": "Premium", "ingredientes": "Escarola, tomate seco, muçarela de búfala"},
    {"nome": "Lombo", "categoria": "Tradicionais", "ingredientes": "Lombo, requeijão"},
    {"nome": "Lombo com Creme de Milho", "categoria": "Especiais", "ingredientes": "Muçarela, lombo, creme de milho"},
    {"nome": "Marguerita", "categoria": "Tradicionais", "ingredientes": "Muçarela, requeijão com folha ou molho de manjericão"},
    {"nome": "Milho", "categoria": "Vegetarianas", "ingredientes": "Milho, requeijão"},
    {"nome": "Muçarela", "categoria": "Tradicionais", "ingredientes": "Muçarela, molho de tomate, orégano, azeitona"},
    {"nome": "Muçarela de Búfala", "categoria": "Premium", "ingredientes": "Muçarela de búfala, tomate fatiado, manjericão ou pesto, azeitonas pretas picadas"},
    {"nome": "Napolitana", "categoria": "Tradicionais", "ingredientes": "Muçarela, parmesão, rodelas de tomate"},
    {"nome": "Palmito", "categoria": "Vegetarianas", "ingredientes": "Muçarela, palmito"},
    {"nome": "Parmegiana", "categoria": "Especiais", "ingredientes": "Strogonoff, muçarela, parmesão"},
    {"nome": "Paschoalito", "categoria": "Especiais", "ingredientes": "Ricota, peito de peru, muçarela, parmesão ralado"},
    {"nome": "Peito de Peru", "categoria": "Tradicionais", "ingredientes": "Peito de peru, requeijão"},
    {"nome": "Pepperoni", "categoria": "Tradicionais", "ingredientes": "Muçarela, pepperoni"},
    {"nome": "Pomodoro", "categoria": "Vegetarianas", "ingredientes": "Muçarela picada, tomate fatiado, salpicado de alho"},
    {"nome": "Portuguesa", "categoria": "Tradicionais", "ingredientes": "Presunto, palmito, ovo, ervilha, cebola"},
    {"nome": "Prestígio", "categoria": "Doces", "ingredientes": "Chocolate e coco"},
    {"nome": "Brigadeiro", "categoria": "Doces", "ingredientes": "Chocolate e granulado"},
    {"nome": "Chocoball", "categoria": "Doces", "ingredientes": "Chocolate e chocoball"},
    {"nome": "Presunto", "categoria": "Tradicionais", "ingredientes": "Muçarela, presunto, tomate"},
    {"nome": "Provolombo", "categoria": "Especiais", "ingredientes": "Muçarela, lombo, provolone"},
    {"nome": "Quatro Queijos", "categoria": "Tradicionais", "ingredientes": "Gorgonzola, muçarela, requeijão, provolone"},
    {"nome": "Romeu e Julieta", "categoria": "Doces", "ingredientes": "Goiabada e muçarela"},
    {"nome": "Rúcula", "categoria": "Vegetarianas", "ingredientes": "Muçarela, tomate seco, rúcula e alho ou parmesão"},
    {"nome": "Rúcula com Muçarela de Búfala", "categoria": "Premium", "ingredientes": "Muçarela de búfala, rúcula, tomate seco, alho ou parmesão"},
    {"nome": "Salame", "categoria": "Tradicionais", "ingredientes": "Salame, muçarela"},
    {"nome": "Sensação", "categoria": "Doces", "ingredientes": "Chocolate e morango"},
    {"nome": "Siciliana", "categoria": "Especiais", "ingredientes": "Muçarela, champignon, bacon"},
    {"nome": "Sonho de Valsa", "categoria": "Doces", "ingredientes": "Bombom e chocolate"},
    {"nome": "Strogonoff", "categoria": "Especiais", "ingredientes": "Strogonoff, batata palha, requeijão"},
    {"nome": "Strogonoff de Frango", "categoria": "Especiais", "ingredientes": "Strogonoff de frango, requeijão, batata palha"},
    {"nome": "Tomate Seco", "categoria": "Vegetarianas", "ingredientes": "Muçarela, tomate seco"},
    {"nome": "Tomate Seco com Muçarela de Búfala", "categoria": "Premium", "ingredientes": "Tomate seco, muçarela de búfala, molho de tomate, orégano"},
    {"nome": "Toscana", "categoria": "Tradicionais", "ingredientes": "Muçarela, calabresa moída, cebola, parmesão ralado"},
    {"nome": "Três Queijos", "categoria": "Vegetarianas", "ingredientes": "Muçarela, requeijão, provolone"},
    {"nome": "Vídeo Car", "categoria": "Especiais", "ingredientes": "Berinjela apimentada, toscana, palmito, tomate seco, requeijão, bacon, alho"}
];

// sort com localeCompare coloca as pizzas em ordem alfabética (respeitando acentos).
pizzas.sort(function (a, b) {
    return a.nome.localeCompare(b.nome, "pt-BR");
});

// Listas utilizadas para montar uma massa personalizada.
const massas = ["Espaguete", "Fettuccine", "Fusilli", "Penne", "Penne Tricolor", "Farfalle", "Capelette", "Nhoque"];
const ingredientes = ["Frutos do mar", "Azeite", "Margarina", "Aliche", "Bacon", "Calabresa", "Cebola", "Alho", "Presunto", "Frango",
     "Brócolis", "Tomate", "Milho", "Ervilha", "Azeitona preta", "Azeitona verde", "Champignon", "Muçarela", "Provolone", "Palmito",
      "Cenoura", "Salsinha", "Cebolinha", "Manjericão", "Alcaparra", "Alho poró", "Pimenta", "Orégano", "Passas", "Parmesão", "Tomate seco"];
const molhos = ["Branco", "Branco com Espinafre", "Bolonhesa", "Rosê", "Ao Sugo", "4 Queijos"];

// . ELEMENTOS E VARIÁVEIS
// getElementById encontra um elemento pelo atributo id definido no HTML.
// Array que guarda os itens escolhidos pelo cliente.
const busca = document.getElementById("busca");
const categoria = document.getElementById("categoria");
const listaPizzas = document.getElementById("listaPizzas");
// Cada item do pedido é um objeto: { nome: "Pizza: Bacon", qtd: 2 }.
let pedido = [];

// Recupera o pedido salvo no navegador. JSON.parse converte texto em array.
try {
    pedido = JSON.parse(localStorage.getItem("diNapoliPedido") || "[]");
    if (!Array.isArray(pedido)) pedido = [];
    // filter descarta qualquer item que não esteja no formato esperado.
    pedido = pedido.filter(function (p) {
        return p && typeof p.nome === "string" && Number.isInteger(p.qtd) && p.qtd > 0;
    });
} catch (erro) {
    pedido = []; // Se não for possível ler os dados, começa com pedido vazio.
}

// Remove acentos e diferenças entre maiúsculas e minúsculas na pesquisa.
function normalizar(texto) {
    return texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

// Mostra uma mensagem rápida na barra de aviso (no lugar do alert) e some depois de 3 segundos.
let temporizador;
function mostrarAviso(mensagem) {
    const aviso = document.getElementById("aviso");
    aviso.textContent = mensagem;
    clearTimeout(temporizador); // Cancela o tempo anterior, se houver.
    temporizador = setTimeout(function () {
        aviso.textContent = "";
    }, 3000);
}

// . EXIBIÇÃO E FILTRO DAS PIZZAS
function mostrarPizzas() {
    listaPizzas.innerHTML = ""; // Limpa os cartões antes de desenhar novamente.
    let quantidade = 0;
    for (let i = 0; i < pizzas.length; i++) {
        const pizza = pizzas[i];
        const texto = normalizar(pizza.nome + " " + pizza.ingredientes);
        // includes verifica se o texto pesquisado está no nome ou ingredientes.
        if (!texto.includes(normalizar(busca.value))) continue;
        if (categoria.value !== "Todas" && categoria.value !== pizza.categoria) continue;

        const cartao = document.createElement("article");
        cartao.className = "cartao";
        cartao.dataset.categoria = pizza.categoria; // O CSS usa isso para colorir cada categoria.
        // Os dados abaixo vêm exclusivamente do catálogo fixo deste arquivo.
        cartao.innerHTML = `<small>${pizza.categoria}</small><h3>${pizza.nome}</h3><p>${pizza.ingredientes}</p>`;
        const botao = document.createElement("button");
        botao.textContent = "Adicionar";
        // O evento click executa a função quando o cliente clica no botão.
        botao.addEventListener("click", function () {
            adicionarPedido("Pizza: " + pizza.nome);
        });
        cartao.appendChild(botao);
        listaPizzas.appendChild(cartao);
        quantidade++;
    }
    // Ajusta o texto para singular, plural ou nenhum resultado.
    let texto = quantidade + " sabores encontrados";
    if (quantidade === 1) texto = "1 sabor encontrado";
    if (quantidade === 0) texto = "Nenhum sabor encontrado. Tente outra palavra ou categoria.";
    document.getElementById("resultado").textContent = texto;
}
// input dispara a cada digitação; change dispara quando a categoria muda.
busca.addEventListener("input", mostrarPizzas);
categoria.addEventListener("change", mostrarPizzas);

// Preenche os dois campos de seleção com os sabores disponíveis.
for (const pizza of pizzas) {
    for (const id of ["metade1", "metade2"]) {
        const opcao = document.createElement("option");
        opcao.textContent = pizza.nome;
        document.getElementById(id).appendChild(opcao);
    }
}
document.getElementById("metade2").selectedIndex = 1;
document.getElementById("formPizza").addEventListener("submit", function (evento) {
    evento.preventDefault(); // Impede que o formulário recarregue a página.
    const primeira = document.getElementById("metade1").value;
    const segunda = document.getElementById("metade2").value;
    if (primeira === segunda) {
        mostrarAviso("Escolha dois sabores diferentes.");
        return;
    }
    adicionarPedido("Pizza meio a meio: " + primeira + " / " + segunda);
});

// . MONTAGEM DE MASSAS
// Esta função reutilizável cria uma caixa de seleção para cada opção da lista.
function criarOpcoes(id, opcoes, limite) {
    const area = document.getElementById(id);
    for (const opcao of opcoes) {
        const label = document.createElement("label");
        const campo = document.createElement("input");
        campo.type = "checkbox";
        campo.value = opcao;
        campo.addEventListener("change", function () {
            // querySelectorAll encontra todos os campos marcados neste grupo.
            if (limite && area.querySelectorAll("input:checked").length > limite) {
                campo.checked = false;
                mostrarAviso("Escolha no máximo " + limite + " opções.");
            }
        });
        label.append(campo, document.createTextNode(opcao));
        area.appendChild(label);
    }
}
criarOpcoes("opcoesMassas", massas, 2);
criarOpcoes("opcoesIngredientes", ingredientes, 0); // Zero significa sem limite.
criarOpcoes("opcoesMolhos", molhos, 2);

// Retorna os valores marcados em um grupo de checkboxes.
function selecionados(id) {
    const campos = document.getElementById(id).querySelectorAll("input:checked");
    const valores = [];
    for (const campo of campos) valores.push(campo.value);
    return valores;
}
document.getElementById("formMassa").addEventListener("submit", function (evento) {
    evento.preventDefault();
    const m = selecionados("opcoesMassas");
    const i = selecionados("opcoesIngredientes");
    const s = selecionados("opcoesMolhos");
    if (m.length === 0 || s.length === 0) {
        mostrarAviso("Selecione pelo menos uma massa e um molho.");
        return;
    }
    // join transforma os elementos de um array em texto separado por vírgulas.
    adicionarPedido("Massa: " + m.join(", ") + " | Ingredientes: " + (i.join(", ") || "Nenhum") + " | Molhos: " + s.join(", "));
    evento.target.reset(); // Limpa as escolhas após adicionar o item.
});

// . CARRINHO
function adicionarPedido(nome) {
    // find procura no array um item com o mesmo nome; se achar, só aumenta a quantidade.
    const existente = pedido.find(function (p) {
        return p.nome === nome;
    });
    if (existente) {
        existente.qtd++;
    } else {
        pedido.push({ nome: nome, qtd: 1 }); // push insere um elemento no final do array.
    }
    atualizarPedido();
    mostrarAviso("Item adicionado ao pedido!");
}

// Soma as quantidades de todos os itens (ex.: 2 pizzas + 1 massa = 3).
function totalItens() {
    let total = 0;
    for (const p of pedido) total += p.qtd;
    return total;
}

// Cria um botão pequeno (usado no + e no − de cada item).
function criarBotaoQtd(texto, rotulo, acao) {
    const botao = document.createElement("button");
    botao.type = "button";
    botao.textContent = texto;
    botao.className = "qtd";
    botao.setAttribute("aria-label", rotulo);
    botao.addEventListener("click", acao);
    return botao;
}

// Controla o botão flutuante "Ver pedido".
let pedidoVisivel = false; // Fica true enquanto a seção do pedido aparece na tela.
function atualizarBotaoFlutuante() {
    const botao = document.getElementById("botaoPedido");
    document.getElementById("contadorFlutuante").textContent = totalItens();
    botao.hidden = pedido.length === 0 || pedidoVisivel;
}
// IntersectionObserver avisa quando um elemento entra ou sai da tela.
if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entradas) {
        pedidoVisivel = entradas[0].isIntersecting;
        atualizarBotaoFlutuante();
    }).observe(document.getElementById("pedido"));
}

function atualizarPedido() {
    const lista = document.getElementById("itensPedido");
    lista.innerHTML = "";
    document.getElementById("contador").textContent = totalItens();
    atualizarBotaoFlutuante();
    for (let i = 0; i < pedido.length; i++) {
        const linha = document.createElement("li");
        const descricao = document.createElement("span");
        descricao.textContent = pedido[i].nome; // textContent exibe texto sem interpretar HTML.

        // Controle de quantidade: − número +
        const controle = document.createElement("div");
        controle.className = "controle";
        const numero = document.createElement("strong");
        numero.textContent = pedido[i].qtd;
        controle.append(
            criarBotaoQtd("−", "Diminuir quantidade", function () {
                pedido[i].qtd--;
                if (pedido[i].qtd === 0) pedido.splice(i, 1); // Quantidade zero remove o item.
                atualizarPedido();
            }),
            numero,
            criarBotaoQtd("+", "Aumentar quantidade", function () {
                pedido[i].qtd++;
                atualizarPedido();
            })
        );
        const remover = document.createElement("button");
        remover.type = "button";
        remover.textContent = "Remover";
        remover.addEventListener("click", function () {
            pedido.splice(i, 1); // Remove um elemento na posição i.
            atualizarPedido();
        });
        controle.appendChild(remover);

        linha.append(descricao, controle);
        lista.appendChild(linha);
    }
    if (pedido.length === 0) lista.textContent = "Seu pedido está vazio.";
    // localStorage mantém o pedido mesmo depois de atualizar a página.
    try { localStorage.setItem("diNapoliPedido", JSON.stringify(pedido)); } catch (erro) { /* O carrinho ainda funciona em memória. */ }
    document.getElementById("limpar").disabled = pedido.length === 0;
    document.getElementById("finalizar").disabled = pedido.length === 0;
}

// Esvazia o pedido inteiro (pergunta antes para evitar clique sem querer).
document.getElementById("limpar").addEventListener("click", function () {
    if (confirm("Deseja remover todos os itens do pedido?")) {
        pedido = [];
        voltarParaEdicao();
        atualizarPedido();
        mostrarAviso("Pedido limpo.");
    }
});

// . DADOS DO CLIENTE E COMANDA
const tipo = document.getElementById("tipo");
const campoMesa = document.getElementById("campoMesa");
// A mesa só é necessária quando o cliente vai comer no local.
tipo.addEventListener("change", function () {
    campoMesa.hidden = tipo.value !== "Comer aqui";
});

// Esconde a comanda e mostra o formulário de novo.
function voltarParaEdicao() {
    document.getElementById("comanda").hidden = true;
    document.getElementById("formPedido").hidden = false;
    document.getElementById("itensPedido").hidden = false;
    document.getElementById("limpar").hidden = false;
}
document.getElementById("editar").addEventListener("click", voltarParaEdicao);

document.getElementById("formPedido").addEventListener("submit", function (evento) {
    evento.preventDefault();
    const nome = document.getElementById("nome").value.trim();
    const mesa = document.getElementById("mesa").value;
    const obs = document.getElementById("obs").value.trim();
    if (pedido.length === 0) {
        mostrarAviso("Adicione pelo menos um item ao pedido.");
        return;
    }
    if (nome === "") {
        mostrarAviso("Digite seu nome.");
        return;
    }
    if (tipo.value === "Comer aqui" && mesa === "") {
        mostrarAviso("Informe o número da mesa.");
        return;
    }

    // Monta a comanda que será mostrada ao garçom.
    let dados = "Cliente: " + nome + " | " + tipo.value;
    if (tipo.value === "Comer aqui") dados += " | Mesa " + mesa;
    document.getElementById("dadosComanda").textContent = dados;

    const itens = document.getElementById("itensComanda");
    itens.innerHTML = "";
    for (const p of pedido) {
        const linha = document.createElement("li");
        linha.textContent = p.qtd + "x " + p.nome;
        itens.appendChild(linha);
    }
    document.getElementById("obsComanda").textContent = obs ? "Observações: " + obs : "";

    // Troca a tela de edição pela comanda.
    document.getElementById("formPedido").hidden = true;
    document.getElementById("itensPedido").hidden = true;
    document.getElementById("limpar").hidden = true;
    document.getElementById("comanda").hidden = false;
    document.getElementById("pedido").scrollIntoView();
});
// . INICIALIZAÇÃO: executa estas funções assim que a página é carregada.
mostrarPizzas();
atualizarPedido();
