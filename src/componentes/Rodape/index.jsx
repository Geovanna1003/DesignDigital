import estilos from "./Rodape.module.css";
import Image from "next/image";
import Logo from "../../../public/logo.png";
import Facebook from "../../../public/facebook.png";
import Twitter from "../../../public/twitter.png";
import Linkedin from "../../../public/linkedin.png";
import Dribble from "../../../public/dribble.png";
import Behance from "../../../public/behance.png";
import Google from "../../../public/google.png";

export default function Rodape(props){
    const temaClasse = props.temaAtual === 'light' ? estilos.claro : estilos.escuro;
    return(
        <footer className={`${estilos.container_footer} ${temaClasse}`}>
            <div className={estilos.footer}>
               <div className={estilos.info_footer}>
                   <Image 
                     src={Logo} 
                     alt="logomarca"
                   />
                   <p>Ajudamos a criar uma personalidade digital construindo sua marca no ambiente online utilizando estratégias,
                     ferramentas e tecnologias personalizadas.
                   </p>
               </div>
               <div className={estilos.icone_rede}>
                <Image src={Facebook} alt="facebook"  width={45}  height={45} />
                <Image src={Twitter}  alt="twitter"   width={45}  height={45} />
                <Image src={Linkedin} alt="linkedin"  width={45}  height={45} />
                <Image src={Dribble}  alt="dribble"   width={45}  height={45} />
                <Image src={Behance}  alt="behance"   width={45}  height={45} />
                <Image src={Google}   alt="google"    width={45}  height={45} />
                
               </div>
            </div>
            <div className={estilos.copyright}>
                <p>Copyright 2022 &copy; <span>Geovanna Alves</span></p>
            </div>

        </footer>
    );
}
