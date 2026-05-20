import "./Contador2.css";
import { useState } from "react";
import Botao from "./Botao/Botao";

const Contador2 = () => {
  const [contador, setContador] = useState(0);

  return (
    <div className="contador-box">
      <h1 className="titulo2">
        Contador: <span className="numero">{contador}</span>
      </h1>

      <div className="botoes-container">
        <Botao
          texto="Incrementar"
          classe="btn-incrementar"
          clique={() => setContador(contador + 1)}
        />

        <Botao
          texto="Decrementar"
          classe="btn-decrementar"
          clique={() => setContador(contador - 1)}
        />

        <Botao
          texto="Limpar"
          classe="btn-limpar"
          clique={() => setContador(0)}
        />
      </div>
    </div>
  );
};

export default Contador2;