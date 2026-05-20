import "./App.css"
import Titulo from "./components/Titulo/Titulo";
import TituloProps from "./components/TituloProps/TituloProps";
import TituloUseState from "./components/TituloUseState/TituloUseState";
import Contador from "./components/Contador/Contador";
import Contador2 from "./components/Contador2/Contador2";

const  App = () => {
  return(
    <>
      <Titulo />
      <hr />
      <TituloProps
        descricao = "FrontEnd"
        cor = "ciano"
      />
      <hr />
      <TituloProps
        cor = "red"
        qtdAlunos = {30}
        paragrafo = {true}
      />
      <hr />
      <TituloUseState cor = "orange "/>
      <TituloUseState cor = "pink "/>
      <hr />
      <Contador/>
    </>
  )
}

export default App