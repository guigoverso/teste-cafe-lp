import { depoimentos } from './content/copy'
import { Header } from './sections/Header'
import { Hero } from './sections/Hero'
import { Experiencia } from './sections/Experiencia'
import { Cafe } from './sections/Cafe'
import { Cardapio } from './sections/Cardapio'
import { ComoReservar } from './sections/ComoReservar'
import { Depoimentos } from './sections/Depoimentos'
import { Faq } from './sections/Faq'
import { Formulario } from './sections/Formulario'
import { Localizacao } from './sections/Localizacao'
import { CtaFinal } from './sections/CtaFinal'
import { Rodape } from './sections/Rodape'
import { Fixos } from './sections/Fixos'

function App() {
  return (
    <>
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <Hero />
        <Experiencia />
        <Cafe />
        <Cardapio />
        <ComoReservar />
        {depoimentos.publicar && <Depoimentos />}
        <Faq />
        <Formulario />
        <Localizacao />
        <CtaFinal />
      </main>
      <Rodape />
      <Fixos />
    </>
  )
}

export default App
