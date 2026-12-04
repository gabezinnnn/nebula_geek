const express = require('express')
const cors = require('cors')
const mysql = require('mysql2')

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password:"",
    database:"db_geekstore"
})

const ler = (req, res) => {
    const sql = 'select * from produtos order by destaque'
    db.query(sql, (err, result) => {
        if (err){
            console.log("Erro: " + err)
            return res.status(500).send("Erro interno no servidor")
        }
        return res.status(200).json(result)
    })
}

const cadastrar = (req, res) => {
    const dados = req.body
    if(dados){
        const my = `insert into produtos(nome, categoria, descricao, marca, preco, quantidade, imagem_url, data_lancamento, condicao, destaque) values (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
        const sql = [
            dados.nome,
            dados.categoria,
            dados.descricao,
            dados.marca,
            dados.preco,
            dados.quantidade,
            dados.imagem,
            dados.data,
            dados.condicao,
            dados.destaque
        ]
        db.query(my, sql, (err, result) => {
            if (err) {
                console.log("Erro: " + err)
                return res.status(500).send("Erro interno no servidor.")
            }

            return res.send('Cadastrado com sucesso!')
        })
    }else{
        res.status(400).send("Dados não retornaram.")
    }
}

const atualizar = (req, res) => {
    const dados = req.body
    const id = req.params.id
    if(dados && id){
        const my = `update produtos set nome = ?, categoria = ?, descricao = ?, marca = ?, preco = ?, quantidade = ?, imagem_url = ?, data_lancamento = ?, condicao = ?, destaque = ? where id = ?`
        const sql = [
            dados.nome,
            dados.categoria,
            dados.descricao,
            dados.marca,
            dados.preco,
            dados.quantidade,
            dados.imagem,
            dados.data,
            dados.condicao,
            dados.destaque,
            id
        ]
        db.query(my, sql, (err, result) => {
            if (err) {
                console.log("Erro: " + err)
                return res.status(500).send("Erro interno no servidor.")
            }

            return res.send('Atualizado com sucesso.')
        })
    }else{
        res.status(400).send("Dados e/ou id não retornaram")
    }
}

const deletar = (req, res) => {
    const id = req.params.id
    if(id){
        const sql = `delete from produtos where id = ?`
        db.query(sql, [id], (err, result) => {
            if (err) {
                console.log("Erro: " + err)
                return res.status(500).send("Erro interno no servidor.")
            }

            return res.send('Deletado com sucesso!')
        })
    }else{
        res.status(400).send("Id não retornou.")
    }
}

const login = (req, res) => {
    const dados = req.body
    if(!dados){
        res.status(400).send("Dados não retornaram.")
    }else{
        const sql = `select * from usuario where email = '${dados.email}' and senha = password('${dados.senha}')`
        db.query(sql, (err, result) => {
            if (err) {
                console.log("Erro: " + err)
                return res.status(500).send("Erro interno no servidor.")
            }

            res.status(200).json(result)
        })
    }

}

const app = express()
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({extended: true}))
app.get('/ler', ler)
app.post('/login', login)
app.post('/cadastrar', cadastrar)
app.put('/atualizar/:id', atualizar)
app.delete('/deletar/:id', deletar)
const PORT = 3000

app.listen(PORT, () => {
    console.log("Tá funcionando, porta: " + PORT)
})