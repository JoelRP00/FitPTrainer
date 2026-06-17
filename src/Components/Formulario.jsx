import {useState} from 'react'
import style from './Formulario.module.css'
import {useNavigate} from 'react-router-dom'

function Formulario() {
    const [login, setLogin] = useState()
    const [senha, setSenha] = useState()
    const navigate = useNavigate();

    function goToRegister(){
        navigate("/registrar");
    }

    async function logar(e) 
    {
        e.preventDefault()
        const user = {
            username: login,
            password: senha
        }
        try{
        const response = await fetch("http://localhost:5235/api/Auth/Logar", {
            method: "POST",
            headers: {
                "Content-Type" : "application/json"
            },
            body: JSON.stringify(user)
        });

        if(!response.ok)
        {
            alert("Login inválido");
            return;
        }
        const token = await response.text();
        localStorage.setItem("token", token);
        alert(token);
    }catch(err)
    {
        console.log(err);
        alert("Erro ao logar");
    }
}

    return (
        <div className={style.principalLogin}>
            <section className={style.leftSection}>
                <h1> Gestão completa de alunos </h1>
                <h1> Gestão completa de alunos </h1>
                <h1> Gestão completa de alunos </h1>

            </section>
        <section className={style.rightSection}>
        <div className={style.login}>
            <h1>FAÇA SEU LOGIN</h1>
            <form className={style.formulario} onSubmit={logar}>
            <label htmlFor="login">Login:</label>
            <input type="text" id="login" name="login" onChange={(e) => setLogin(e.target.value)} />

            <label htmlFor="senha">Senha:</label>
            <input type="password" id="senha" name="senha" onChange={(e) => setSenha(e.target.value)} />

            <button type="submit">Enviar</button>
            <button type="button" onClick={goToRegister}>Registrar </button>
        </form>
        
        </div>                  
       </section>
       </div>
    )

}
        
            

export default Formulario