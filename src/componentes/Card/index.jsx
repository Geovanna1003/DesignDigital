import estilos from "./Card.module.css";

export default function Card(props) {
    const temaClasse = props.temaAtual === "dark" ? estilos.escuroBorda : "";
    return(
    
        <div className={`${estilos.card} ${temaClasse}`}>
            <span>{props.data}</span>
            <h3>{props.titulo}</h3>
            <small>{props.empresa}</small>
            <p>{props.paragrafo}</p>
        </div>  
        
    );
}