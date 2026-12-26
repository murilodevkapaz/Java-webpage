import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <article className="article">
      <div className="eyebrow">CADERNO DE ESTUDOS</div>
      <h1>Aprenda Java, um passo de cada vez.</h1>
      <p className="lead">Um espaço simples para organizar suas anotações, exemplos e descobertas enquanto aprende Java.</p>
      <div className="callout"><strong>Este site é seu.</strong> Edite o menu em <code>src/data/lessons.js</code> e crie lições conforme avança.</div>
      <h2>Por onde começar</h2>
      <p>Comece com o primeiro programa e depois avance pelos fundamentos. Os tópicos da barra lateral podem ser reorganizados e expandidos.</p>
      <Link className="primary-link" to="/fundamentos/primeiro-programa">Abrir primeira lição <span>→</span></Link>
      <h2>Como adicionar uma lição</h2>
      <ol>
        <li>Inclua o título e o caminho em <code>navigation</code>, no arquivo <code>src/data/lessons.js</code>.</li>
        <li>Crie o conteúdo correspondente em <code>lessonContent</code>, usando o caminho sem a barra inicial como chave.</li>
        <li>Para código, informe a propriedade <code>code</code>; o componente aplica o tema Dracula automaticamente.</li>
      </ol>
    </article>
  )
}
