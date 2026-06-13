import {useState} from 'react'

function TesteComponente() {
const [contador, setContador] = useState(0);    
    return (
        <div>
        <h1>{contador}</h1>
        <button onClick={() =>setContador(contador+1)}>adicionar</button>
        </div>
        )
            
}
export default TesteComponente