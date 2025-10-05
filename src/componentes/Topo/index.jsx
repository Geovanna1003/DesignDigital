import estilos from "./Topo.module.css";
import Image from "next/image";
import Logo from "../../../public/logo.png";
import Sun from "../../../public/sun.png";
import Moon from "../../../public/moon.png";


export default function Topo(props) {
    const temaClasse = props.temaAtual === 'light' ? estilos.claro : estilos.escuro;
    const botaoClasse = props.temaAtual === 'light' ? estilos.botaoClaro : estilos.botaoEscuro;
    return(
        <header className={`${estilos.topo} ${temaClasse}`}>
            
                <Image 
                   src={Logo} 
                   alt="Agência Digital"
                   width={50}
                   height={35} 
                />
                <button 
                   className={`${estilos.botaoTema} ${botaoClasse}`} 
                   onClick={props.alternarTema}
                 >
                 <Image 
                   src={props.temaAtual === "light" ? Moon : Sun}
                   width={35}
                   height={35}
                 />   
                    

                </button>
             
        </header>
    );
}   