import { depoimentos } from './content/copy'
import { Wave } from './components/Wave'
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
  const comDepoimentos = depoimentos.publicar

  return (
    <>
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <Hero />
        <Wave from="linen" to="paper" shape="crista" />
        <Experiencia />
        <Wave from="paper" to="linen" shape="vale" />
        <Cafe />
        <Wave from="linen" to="paper" shape="crista" />
        <Cardapio />
        <Wave from="paper" to="sage" shape="vale" />
        <ComoReservar />
        {comDepoimentos ? (
          <>
            <Wave from="sage" to="linen" shape="crista" />
            <Depoimentos />
            <Wave from="linen" to="paper" shape="vale" />
          </>
        ) : (
          <Wave from="sage" to="paper" shape="crista" />
        )}
        <Faq />
        <Wave from="paper" to="linen" shape="crista" />
        <Formulario />
        <Wave from="linen" to="paper" shape="vale" />
        <Localizacao />
        <Wave from="paper" to="coffee" shape="crista" />
        <CtaFinal />
      </main>
      <Rodape />
      <Fixos />
    </>
  )
}

export default App
