import "./CartaoProduto.css";
import Botao from "../Contador2/Botao/Botao"; 

const CartaoProduto = (props) => {
  return (
    <div className="cartao-produto">
      <img className="imagem-produto" src={props.imagem} alt={props.nome}/>
      <h3>{props.nome}</h3>
      <p>R$ {props.preco}</p>
      
      <Botao 
        texto="Comprar" 
        classe="btn-comprar" 
        clique={() => alert(`${props.nome} adicionado ao carrinho!`)} 
      />
    </div>
  );
};

export default CartaoProduto;