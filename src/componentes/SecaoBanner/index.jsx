import estilos from "./SecaoBanner.module.css";
import Image from "next/image";



export default function SecaoBanner(props) {
    return(
        <section className={estilos.container_banner}>
            <div className={estilos.colunaImagem}></div>

            <div className={estilos.colunaTexto}>
                <p>BRANDING / UI / UX / TECNOLOGIA</p>
                <h2>Agência de Branding</h2>
                <span>e design digital</span>
            </div>
        </section>
    );

}