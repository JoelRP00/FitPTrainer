import {useState} from 'react'
function Registrar() {
    const [login, setLogin] = useState();
    const [password, setPassword] = useState();

    async function cadastrar(e)
    {
        e.preventDefault();
        
        const user = {
            username: login,
            password: password
        }

        try {
            const response = await fetch("http://localhost:5235/api/Auth/Registro", {
                method: "POST",
                headers: {
                    "Content-Type" : "application/json"
                },
                body: JSON.stringify(user)
            })

            if(response.ok)
                alert("Usuário cadastrado com sucesso");
            else
                alert("Erro ao cadastrar");
        }catch(err){
            console.log(err)
            alert("Erro de conexão");
        }

    }
    return(
        <div>
            <h1>Registrar</h1>
            <form onSubmit={cadastrar}>
                <input type="text" placeholder="Login" onChange={(e)=> setLogin(e.target.value)}/>
                <input type="password" placeholder="Senha" onChange={(e)=> setPassword(e.target.value)}/>
                <button type="submit">Registrar</button>
            </form>
        </div>
    )
}
export default Registrar