import { useState } from 'react'
import Logo from '/logocontador.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div>
      <img src={Logo} className="logo" alt="logoaplicativo" />
    </div>
      <h1>Contador De Pacientes</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          Adicionar Paciente: {count}
        </button>

<div className="card">
        <button onClick={() => setCount((count) => count = 0)}>
          Redefinir
        </button>

        </div>

        <p>
          
        </p>
      </div>
      <h4 className="read-the-docs">
        Clique nesse botão para aumentar a quantidade de pacientes
      </h4>
    </>
  )
}

export default App
