const api_url = 'http://localhost:3000'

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
        const resp = await fetch(`${api_url}/login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(login)
        })

        if (resp.ok) {
            window.location.href = './admin.html'
        } else {
            alert("Não encontrado.")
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
    nomeMiniatura.classList.add("space-grotesk")
    nomeMiniatura.textContent = nome

    const categoriaMiniatura = document.createElement("p")
    categoriaMiniatura.classList.add("inter")
    categoriaMiniatura.textContent = "Categoria: " + categoria

    const descricaoMiniatura = document.createElement("p")
    descricaoMiniatura.classList.add("inter")
    descricaoMiniatura.textContent = "Descrição: " + descricao

    const marcaMiniatura = document.createElement("p")
    marcaMiniatura.classList.add("inter")
    marcaMiniatura.textContent = "Marca: " + marca

    const precoMiniatura = document.createElement("p")
    precoMiniatura.textContent = "R$ " + preco.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })
    precoMiniatura.classList.add("inter")
    precoMiniatura.classList.add("preco")

    const quantidadeMiniatura = document.createElement("p")
    quantidadeMiniatura.classList.add("inter")
    quantidadeMiniatura.textContent = "Quantidade: " + quantidade

    let dataMiniatura = null

    if (data) {
        dataMiniatura = document.createElement("p")
        const dataFormatada = new Date(data).toLocaleDateString("pt-BR")
        dataMiniatura.classList.add("inter")
        dataMiniatura.textContent = "Data de Lançamento: " + dataFormatada
    }

    const condicaoMiniatura = document.createElement("p")
    condicaoMiniatura.classList.add("inter")
    condicaoMiniatura.textContent = "Condição da peça: " + condicao

    if (dataMiniatura) {
        info.append(
            nomeMiniatura, categoriaMiniatura, descricaoMiniatura, marcaMiniatura,
            quantidadeMiniatura, dataMiniatura, condicaoMiniatura, precoMiniatura
        )
    } else {
        info.append(
            nomeMiniatura, categoriaMiniatura, descricaoMiniatura, marcaMiniatura,
            quantidadeMiniatura, condicaoMiniatura, precoMiniatura
        )
    }
    card.append(capa, info)
    listar.append(card)
}

async function listarProdutos() {
    try {
        const resposta = await fetch(`${api_url}/ler`)
        const produtos = await resposta.json()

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