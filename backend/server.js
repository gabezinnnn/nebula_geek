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

const login = (req, res) => {
    const dados = req.body
    if(!dados){
        res.status(400).send("Dados não retornaram.")
    }else{
        const sql = 'select * from usuario where email = ? and senha = password(?)'
        db.query(sql, [dados.email, dados.senha], (err, result) => {
            if (err) {
                console.log("Erro: " + err)
                return res.status(500).send("Erro interno no servidor.")
            }

            res.json(result)
        })
    }

}

const app = express()
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({extended: true}))
app.get('/ler', ler)
app.get('/login', login)
const PORT = 3000

app.listen(PORT, () => {
    console.log("Tá funcionando, porta: " + PORT)
})