const express = require('express')
const sqlite3 = require('sqlite3').verbose()

/*criacao do middleware */
const app = express()
const port = 3000

/*chama uma funcao*/
app.use(express.json())

/**chamando banco de dados */
const db = new sqlite3.Database("./banco.db",(err)=>{
    if(err){
        console.log("erro ao conectar o banco dados")
    }else{
        console.log("conectado com sucesso!")
    }


})

/**ROTA para read*/
app.get("/pessoas",(require,response) => {
    db.all("SELECT * FROM pessoas",[],(err, rows) => {
        /**se der erro retorna */
        if(err){
            return response.status(500).json(err.message)


        }
        /**se nao deu erro retorna */
        response.json(rows)

    })



})


/**rota de update */
app.put("/pessoas:id", (require,response) =>{
    const id = require.params.id
    const {nome,email} =require.body

        const sql = `
        UPDATE pessoas SET nome=? , email=? where id=?
    
    `;
    db.run(sql,[nome,email,id], function(err){
        if(err){
            return response.status(500).json(err.message)


        }response.json({mensagem:"pessoa atualizada com sucesso!"})


    })


})


/**CREATE */
app.post("/pessoas",(require,response) =>{
    const {nome,email} = require.body
    const sql = "INSERT INTO pessoas (nome,email) VALUE (?,?);"
    db.run(sql, [nome,email], function(err){
        return response.status(500).json(err,message)


    })



})







/**faz um ouvinte no localhost na porta 3000 */
app.listen(port,() => {
    console.log("servidor rodando em http://localhost:3000")


})




