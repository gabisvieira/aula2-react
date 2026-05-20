import { useState } from "react"
import Botao from "../Contador2/Botao/Botao"
import "./Formulario.css"

const Formulario = () => {
 
    const [inputNome, setInputNome] = useState('');
    const [inputEmail, setInputEmail] = useState('');
    const [inputTelefone, setInputTelefone] = useState('');

    return (
        <>
            <div>
                <form>
                    <div className="input-container">
                        <label className="input-container label" htmlFor="nome">Nome:</label>
                        <input 
                            className="input-container input" 
                            type="text"
                            placeholder="Digite o seu nome"
                            onChange={(e) => setInputNome(e.target.value)}
                        />
                    </div>

                    <div className="input-container">
                        <label className="input-container label" htmlFor="email">Email:</label>
                        <input 
                            className="input-container input" 
                            type="email"
                            placeholder="Digite o seu email"
                            value={inputEmail}
                            onChange={(e) => setInputEmail(e.target.value)}
                        />
                    </div>

                    <div className="input-container">
                        <label className="input-container label" htmlFor="telefone">Telefone:</label>
                        <input 
                            className="input-container input" 
                            type="tel"
                            placeholder="Digite o seu telefone"
                            value={inputTelefone}
                            onChange={(e) => setInputTelefone(e.target.value)}
                        />
                    </div>

                    <Botao classe="btn-submeter" texto="Submeter" />
                </form>
            </div>

            <div className="resultado-container">
                <p>Nome: {inputNome}</p>
                <p>Email: {inputEmail}</p>
                <p>Telefone: {inputTelefone}</p>
            </div>
        </>
    )
}

export default Formulario