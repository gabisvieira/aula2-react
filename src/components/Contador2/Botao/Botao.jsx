import "./Botao.css"

const Botao = ({ texto, clique, classe }) => {
    return(
        <button 
            className={classe}
            onClick={clique}
        >
            {texto}
        </button>
    )
}

export default Botao