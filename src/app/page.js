'use client';
import { useState } from 'react';
import Image from "next/image";
import estilos from "./page.module.css";
import Topo from "@/componentes/Topo";
import SecaoBanner from '@/componentes/SecaoBanner';
import SecaoExperienciaTrabalho from '@/componentes/SecaoExperienciaTrabalho';
import Rodape from '@/componentes/Rodape';



export default function Home() {
  const [tema, setTema] =useState('light');
  function alternarTema(){
    const novoTema = tema === 'light' ? "dark" : 'light';
    setTema(novoTema);
    document.documentElement.className = `theme-${novoTema}`;
  }
  return (
    <div>
      <Topo temaAtual = {tema} alternarTema = {alternarTema}/>
      <SecaoBanner />
      <main>
        <SecaoExperienciaTrabalho temaAtual={tema} />
        <Rodape temaAtual={tema}  />
      </main>
      
    </div>
  );
}
