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
        <div className="eyebrow">LESSON IN PROGRESS</div>
        <h1>This page is ready for your notes.</h1>
        <p className="lead">Add content to <code>src/data/lessons.js</code> to start filling it out.</p>
        <Link className="text-link" to="/">← Back to home</Link>
      </article>
    )
  }

  return (
    <article className="article">
      <div className="eyebrow">JAVA LESSON</div>
      <h1>{lesson.title}</h1>
      <p className="lead">{lesson.description}</p>
      {lesson.sections?.map((section) => (
        <section key={section.heading}>
          <h2>{section.heading}</h2>
          <p>{section.text}</p>

          {section?.code && (
             <CodeBlock code={section.code} language="java" />
          )}
        </section>
      ))}
      {lesson.code && <CodeBlock code={lesson.code} language="java" />}
      <p className="lesson-hint">Tip: use the “Copy” button to take the example into your editor.</p>
    </article>
  )
}
