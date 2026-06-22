const produtos = {
    1: {
        nome: 'Arroz Cristal',
        value: 27.99
    },

    2: {
        nome: 'Feijão Cristal',
        value: 15.99
    },

    3: {
        nome: 'Macarrão Espaguete Cristal',
        value: 3.49
    },

    4: {
        nome: 'Coca-Cola 2L',
        value: 10.99
    },

    5: {
        nome: 'Leite Piracanjuba',
        value: 5.99
    }
}

let carrinho = []
let total = 0

function adicionarProduto() {
    const busca = document.getElementById("busca").value.toLowerCase().trim()

    const quantidade = Number(
        document.getElementById("quantidade").value
    )

    if (quantidade <= 0) {
        alert("Quantidade inválida")
        return
    }

    let codigoEncontrado = busca
    let produto = produtos[busca]

    if (!produto) {
        codigoEncontrado = Object.keys(produtos).find(codigo => produtos[codigo].nome.toLowerCase().includes(busca))

        produto = produtos[codigoEncontrado]
    }

    if (!produto) {
        alert("Produto não encontrado!")
        return
    }

    const itemExistente = carrinho.find(
        item => item.codigo == codigoEncontrado
    )

    if (itemExistente) {
        itemExistente.quantidade += quantidade
    }
    else {
        carrinho.push({
            codigo: codigoEncontrado,
            nome: produto.nome,
            value: produto.value, quantidade
        })
    }

    renderizarCarrinho()

    const bip = document.getElementById("bip")

    if (bip) {
        bip.currentTime = 0
        bip.play()
    }

    document.getElementById("busca").value = ""

    document.getElementById("quantidade").value = 1

    document.getElementById("busca").focus()
}

function renderizarCarrinho() {
    const tbody = document.getElementById("carrinhoBody");
    tbody.innerHTML = "";
    let totalCalculado = 0;

    carrinho.forEach((item, index) => {
        const subtotal =
        item.value * item.quantidade;
        totalCalculado += subtotal;

        tbody.innerHTML += `
        <tr>
            <td>${item.codigo}</td>
            <td>${item.nome}</td>
            <td>
            <button class="qtd-btn" onclick="alterarQtd(${index}, -1)">-</button>
            ${item.quantidade}
            <button class="qtd-btn" onclick="alterarQtd(${index}, 1)">+</button>
            </td>

            <td>R$ ${item.value.toFixed(2)}</td>
            <td>R$ ${subtotal.toFixed(2)}</td>

            <td>
            <button class="remover" onclick="removerItem(${index})">Excluir</button>
            </td>
        </tr>
      `;
    });
    total = totalCalculado;
    document.getElementById("total").textContent = total.toFixed(2);
}

    function calcularTroco() {
        const valorPago = Number(document.getElementById("valorPago").value) || 0;
        const trocoEl = document.getElementById("troco");

        if (valorPago < total) {
            alert("Valor pago insuficiente!");
            trocoEl.textContent = "0.00";
            return
        }
        
        const troco = valorPago - total;
        trocoEl.textContent = troco.toFixed(2);
    }

    function finalizarVenda() {
        if (carrinho.length === 0) {
            alert("Nenhum produto no carrinho!");
            return
        }
        alert("Venda finalizada com sucesso!\n\nTotal: R$ #{total.toFixed(2)}");
        novaVenda();
    }

    function novaVenda() {
        carrinho = [];
        total = 0;
        renderizarCarrinho();

        document.getElementById("valorPago").value = "";
        document.getElementById("troco").textContent = "0.00";
    }

    setInterval(() => {
        const agora = new Date()

        document.getElementById("dataHora").textContent = agora.toLocaleString("pt-BR")
    }, 1000)

    document.getElementById("busca").addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
            adicionarProduto()
        }
    })
