import "./Titulo.css";

function Titulo() {
    let nome = "Patrícia";
    return (
        <div className="container">
            <h1 className="titulo-principal">Aula 2 - Trabalhando useState</h1>
            <h2 className="subtitulo">Olá meu nome é {nome}, e hoje vamos aprender um pouco sobre dar a bunda </h2>
            <p className="paragrafo">O useState é um Hook fundamental do React que permite criar variaveis de estado em componentes funcionais</p>
            <img className="imagem-titulo" src="reactHook.png" alt="imagem da logo do react"></img>
        </div>
    );
}

export default Titulo