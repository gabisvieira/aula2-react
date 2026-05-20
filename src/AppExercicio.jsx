import "./App.css";
import BoasVindas from "./components/BoasVindas/BoasVindas";
import MensagemSecreta from "./components/MensagemSecreta/MensagemSecreta";
import CartaoProduto from "./components/CartaoProduto/CartaoProduto";
import Contador2 from "./components/Contador2/Contador2";
import Botao from "./components/Contador2/Botao/Botao";
import Formulario from "./components/Formulario/Formulario";

const AppExercicio = () => {
  return (
    <div>
      <BoasVindas name="Gabi" />
      <hr />
      <MensagemSecreta mensagem="mensagem secreta" />
      <hr />
      
      <h2>Nossos Produtos</h2>
      <div className="container-produtos">
        <CartaoProduto 
          nome="Urso de Pelúcia" 
          preco="55,90" 
          imagem="ursodepelucia.jpg" 
        />
        <CartaoProduto 
          nome="Boneca" 
          preco="290,99"
          imagem="boneca.jpg" 
        />
        <CartaoProduto 
          nome="Carrinho de Brinquedo" 
          preco="700,90" 
          imagem="carrinho.jpg" 
        />
      </div>

      <hr />
      <Contador2 />
      <Botao />

    <hr />
    <Formulario />
    </div>
  );
};

export default AppExercicio;