import {useState} from 'react'
import style from './Formulario.module.css'
function Formulario() {
    const [login, setLogin] = useState()
    const [senha, setSenha] = useState()
    function handleSubmit(e) 
    {
        e.preventDefault()
        console.log(`Login: ${login} - Senha: ${senha}`)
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
            <form className={style.formulario} onSubmit={handleSubmit}>
            <label htmlFor="login">Login:</label>
            <input type="text" id="login" name="login" onChange={(e) => setLogin(e.target.value)} />

            <label htmlFor="senha">Senha:</label>
            <input type="password" id="senha" name="senha" onChange={(e) => setSenha(e.target.value)} />

            <button type="submit">Enviar</button>
        </form>
        </div>                  
       </section>
       </div>
    )
}
        
            

export default Formulario