const api_url = 'http://localhost:300/'

const btnLogin = document.getElementById('btnLogin')
const modal = document.getElementById('modal')
const btnSair = document.getElementById('btnSair')
const form = document.getElementById('form')
const listar = document.getElementById('listar')

btnLogin.addEventListener('click', () => modal.showModal())
btnSair.addEventListener("click", () => {
    modal.close()
    form.reset()
})
form.addEventListener('submit', async (evento) => {
    evento.preventDefault()
    const login = {
        email: document.getElementById('email').value.trim(),
        senha: document.getElementById('senha').value.trim()
    }
    try {
        const resp = await fetch(`${api_url}login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(login)
        })

        if (resp.ok) {
            window.location.href = '../admin.html'
        } else {
            alert("Erro ao salvar disco. Verificar database")
        }
    } catch (erro) {
        console.error("deu erro ae: " + erro)
        alert("Deu ruim aqui, calmo")
    }
})

function criarCard(nome, categoria, descricao, marca, preco, quantidade, imagem, data, condicao) {
    const card = document.createElement("article")
    card.classList.add("card-miniatura")

    const capa = document.createElement("div")
    capa.classList.add("capa")

    const imagemCapa = document.createElement("img")
    imagemCapa.src = imagem
    capa.appendChild(imagemCapa)

    const info = document.createElement("div")
    info.classList.add("info-miniatura")

    const nomeMiniatura = document.createElement("h3")
    nomeMiniatura.textContent = nome

    const categoriaMiniatura = document.createElement("p")
    categoriaMiniatura.textContent = "Categoria: " + categoria

    const descricaoMiniatura = document.createElement("p")
    descricaoMiniatura.textContent = "Descrição: " + descricao

    const marcaMiniatura = document.createElement("p")
    marcaMiniatura.textContent = "Marca: " + marca

    const precoMiniatura = document.createElement("p")
    precoMiniatura.textContent = "R$ " + preco.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })

    const quantidadeMiniatura = document.createElement("p")
    quantidadeMiniatura.textContent = "Quantidade: " + quantidade

    const dataMiniatura = null

    if (data) {
        dataMiniatura = document.createElement("p")
        dataMiniatura.textContent = "Data de Lançamento: " + data.toLocaleString("pt-BR", { dateStyle: short })
    }

    const condicaoMiniatura = document.createElement("p")
    condicaoMiniatura.textContent = "Condição da peça: " + condicao

    info.append(nomeMiniatura, categoriaMiniatura, descricaoMiniatura, marcaMiniatura,
        precoMiniatura, quantidadeMiniatura, dataMiniatura, condicaoMiniatura
    )
    card.append(capa, info)
    listar.append(card)
}

async function listarProdutos() {
    try {
        const resposta = await fetch(`${api_url}ler`)
        const produtos = resposta.json()

        listar.innerHTML = ""

        if (!produtos.length) {
            mensagemVazia.hidden = false
            listar.appendChild(mensagemVazia)
            return
        }
        mensagemVazia.hidden = true

        produtos.forEach(p => {
            criarCard(p.nome, p.categoria, p.descricao, p.marca, p.preco, p.quantidade, p.imagem_url, p.data_lancamento, p.condicao)
        })
    } catch (erro) {
        console.error("Erro ao carregar discos:", erro)
        alert("Paiou aq, calmo")
    }
}

listarProdutos()