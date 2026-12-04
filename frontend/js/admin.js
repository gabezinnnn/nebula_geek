const api_url = `http://localhost:3000`

const btnSair = document.getElementById("btnSair")
const btnCadastrar = document.getElementById("btnCadastrar")
const listar = document.getElementById("listar")
const mensagemVazia = document.getElementById("mensagemVazia")
const sairCadastro = document.getElementById("sairCadastro")
const modal = document.getElementById("modal")
const form = document.getElementById("form")
let idEditando = null

btnSair.addEventListener('click', () => window.location.href = './index.html')

btnCadastrar.addEventListener('click', () => modal.showModal())

sairCadastro.addEventListener('click', () => modal.close())

modal.addEventListener('close', () => {
    idEditando = null
    form.reset()
})

form.addEventListener("submit", async (evento) => {
    evento.preventDefault()
    if (idEditando) {
        await atualizarProduto(idEditando)
    } else {
        await cadastrarProduto()
    }
})

async function carregarProdutos() {
    try {
        const result = await fetch(`${api_url}/ler`)
        const produtos = await result.json()

        listar.innerHTML = ''

        if (!produtos.length) {
            mensagemVazia.hidden = false
            listar.appendChild(mensagemVazia)
            return
        }

        mensagemVazia.hidden = true

        produtos.forEach(p => {
            criarLinha(p.nome, p.categoria, p.descricao, p.marca, p.preco, p.quantidade, p.imagem_url, p.data_lancamento, p.condicao, p.destaque, p.id)
        })
    } catch (err) {
        console.error("Erro na requisição", err)
        alert("Erro de conexão com o servidor")
    }
}

async function excluirProduto(id) {
    try {
        const result = await fetch(api_url + '/deletar/' + id, {
            method: "DELETE"
        })

        if (result.ok) {
            carregarProdutos()
        } else {
            alert("Deu ruim")
        }
    } catch (err) {
        console.error("Erro na requisição", erro)
        alert("Erro de conexão com o servidor")
    }
}

async function atualizarProduto(id) {

    let condicao = null
    const [radios] = document.getElementsByName('condicao')
    for (let i = 0; i < radios.length; i++) {
        if (radios[i].checked) {
            condicao = radios[i].value
            break
        }
    }
    const dados = {
        nome: document.getElementById('nome').value.trim(),
        categoria: document.getElementById('categoria').value.trim(),
        descricao: document.getElementById('descricao').value.trim(),
        marca: document.getElementById('marca').value.trim(),
        preco: Number(document.getElementById('preco').value.trim()),
        quantidade: Number(document.getElementById('quantidade').value.trim()),
        data: document.getElementById('data_lancamento').value.trim(),
        imagem: document.getElementById('imagem').value.trim(),
        condicao: condicao,
        destaque: document.getElementById('destaque').checked
    }

    try {
        const result = await fetch(`${api_url}/atualizar/${id}`, {
            method: 'PUT',
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(dados)
        })

        if (result.ok) {
            modal.close()
            form.reset()
            carregarProdutos()
        } else {
            alert("Erro ao atualizar o disco. Verifica o BD")
        }
    } catch (err) {
        console.error("Erro na requisição:", err)
        alert("Erro de conexão com o servidor")
    }
}

async function cadastrarProduto() {
    let condicao = null
    const [radios] = document.getElementsByName('condicao')
    for (let i = 0; i < radios.length; i++) {
        if (radios[i].checked) {
            condicao = radios[i].value
            break
        }
    }
    const dados = {
        nome: document.getElementById('nome').value.trim(),
        categoria: document.getElementById('categoria').value.trim(),
        descricao: document.getElementById('descricao').value.trim(),
        marca: document.getElementById('marca').value.trim(),
        preco: Number(document.getElementById('preco').value.trim()),
        quantidade: Number(document.getElementById('quantidade').value.trim()),
        data: document.getElementById('data_lancamento').value.trim(),
        imagem: document.getElementById('imagem').value.trim(),
        condicao: condicao,
        destaque: document.getElementById('destaque').checked
    }
    try{
        const result = await fetch(`${api_url}/cadastrar`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(dados)
        })
        if(result.ok){
            form.reset()
            modal.close()
            carregarProdutos()
        }else{
            alert("Erro ao salvar disco. Verificar database")
        }
    }catch(err){
        console.error("Erro na requisição:", err)
        alert("Erro de conexão com o servidor")
    }
}

function modalAtualizar(nome, categoria, descricao, marca, preco, quantidade, imagem, data, condicao, destaque, id) {
    idEditando = id
    document.getElementById('nome').value = nome
    document.getElementById('categoria').value = categoria
    document.getElementById('descricao').value = descricao
    document.getElementById('marca').value = marca
    document.getElementById('preco').value = preco
    document.getElementById('quantidade').value = quantidade
    document.getElementById('data_lancamento').value = data ? data.substring(0, 10) : '' || ''
    document.getElementById('imagem').value = imagem
    const radios = document.getElementsByName('condicao')
    for (let i = 0; i < radios.length; i++) {
        if (radios[i].value == condicao) {
            radios[i].checked = true
            break
        }
    }
    document.getElementById('destaque').checked = destaque
    modal.showModal()
}

function criarLinha(nome, categoria, descricao, marca, preco, quantidade, imagem, data, condicao, destaque, id) {
    const linha = document.createElement('tr')

    const colunaNome = document.createElement('td')
    const textoNome = document.createElement('h1')
    textoNome.textContent = nome
    textoNome.classList.add('inter')
    colunaNome.append(textoNome)

    const colunaAcoes = document.createElement('td')

    const btnAtualizar = document.createElement('button')
    btnAtualizar.type = 'button'
    btnAtualizar.classList.add('inter')
    btnAtualizar.classList.add('btn-atualizar')
    btnAtualizar.textContent = 'Editar'

    btnAtualizar.addEventListener('click', () => modalAtualizar(nome, categoria, descricao, marca, preco, quantidade, imagem, data, condicao, destaque, id))

    const btnExcluir = document.createElement('button')
    btnExcluir.type = 'button'
    btnExcluir.classList.add('inter')
    btnExcluir.classList.add('btn-excluir')
    btnExcluir.textContent = 'Excluir'
    btnExcluir.addEventListener('click', () => excluirProduto(id))

    colunaAcoes.append(btnAtualizar, btnExcluir)
    linha.append(colunaNome, colunaAcoes)
    listar.append(linha)
}

carregarProdutos()