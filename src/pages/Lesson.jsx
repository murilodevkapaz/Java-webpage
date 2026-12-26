import { Link, useLocation } from 'react-router-dom'
import { lessonContent } from '../data/lessons.js'
import CodeBlock from '../components/CodeBlock.jsx'

export default function Lesson() {
  const location = useLocation()
  const key = location.pathname.replace(/^\//, '')
  const lesson = lessonContent[key]

  if (!lesson) {
    return (
      <article className="article">
        <div className="eyebrow">LIÇÃO EM CONSTRUÇÃO</div>
        <h1>Esta página está pronta para suas anotações.</h1>
        <p className="lead">Adicione o conteúdo em <code>src/data/lessons.js</code> para começar a preenchê-la.</p>
        <Link className="text-link" to="/">← Voltar ao início</Link>
      </article>
    )
  }

  return (
    <article className="article">
      <div className="eyebrow">LIÇÃO DE JAVA</div>
      <h1>{lesson.title}</h1>
      <p className="lead">{lesson.description}</p>
      {lesson.sections?.map((section) => (
        <section key={section.heading}>
          <h2>{section.heading}</h2>
          <p>{section.text}</p>
        </section>
      ))}
      {lesson.code && <CodeBlock code={lesson.code} language="java" />}
      <p className="lesson-hint">Dica: use o botão “Copiar” para levar o exemplo ao seu editor.</p>
    </article>
  )
}
