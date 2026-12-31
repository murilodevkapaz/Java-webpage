import { Link, useLocation } from 'react-router-dom'
import { lessonContent } from '../data/lessons.js'
import CodeBlock from '../components/CodeBlock.jsx'

const lessonImages = import.meta.glob('../assets/images/*', {
  eager: true,
  query: '?url',
  import: 'default',
})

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

  // Converts URLs and custom <link> tags in text into links.
  // Example: "Visit https://example.com or <link>uml UML Diagram</link>."
  const identifyAnchorAndAddTag = (text) => {
    const customLinkPattern = /<link>(.*?)<\/link>/gi
    const urlPattern = /(https?:\/\/[^\s<]+|(?:www\.)?[a-z\d](?:[a-z\d-]*[a-z\d])?(?:\.[a-z\d](?:[a-z\d-]*[a-z\d])?)+(?:\/[^\s<]*)?)/gi

    const convertUrls = (value, baseIndex = 0) => String(value).split(urlPattern).map((part, index) => {
      if (!part || !/^https?:\/\/|^(?:www\.)?[a-z\d]/i.test(part)) return part

      urlPattern.lastIndex = 0
      if (!urlPattern.test(part)) return part

      const punctuation = part.match(/[.,!?;:)\]}]+$/)?.[0] ?? ''
      const url = punctuation ? part.slice(0, -punctuation.length) : part
      const href = /^https?:\/\//i.test(url) ? url : `https://${url}`

      return (
        <span key={`url-${baseIndex}-${index}`}>
          <a className="text-link" href={href} target="_blank" rel="noopener noreferrer">{url}</a>{punctuation}
        </span>
      )
    })

    return String(text).split(customLinkPattern).map((part, index) => {
      if (index % 2 === 0) return convertUrls(part, index)

      const pipeParts = part.split('|').map((item) => item.trim())
      let to
      let label

      if (pipeParts.length === 2) {
        const routeIndex = pipeParts.findIndex((item) => item.startsWith('/'))
        if (routeIndex !== -1) {
          to = pipeParts[routeIndex]
          label = pipeParts[routeIndex === 0 ? 1 : 0]
        } else {
          to = `/${pipeParts[0].replace(/^\//, '')}`
          label = pipeParts[1]
        }
      } else {
        const match = part.trim().match(/^(\/[^\s]+|[^\s]+)(?:\s+(.+))?$/)
        if (match) {
          to = match[1].startsWith('/') ? match[1] : `/${match[1]}`
          label = match[2] ?? match[1]
        }
      }

      if (!to) return part

      return (
        <Link key={`lesson-link-${index}`} className="text-link" to={to}>
          {label}
        </Link>
      )
    })
  }

  return (
    <article className="article">
      <div className="eyebrow">JAVA LESSON</div>
      <h1>{lesson.title}</h1>
      {lesson.description && <p className="lead">{lesson.description}</p>}
      {lesson.sections?.map((section, i) => (
        <section key={section?.heading ?? i}>
          {section?.heading && <h2>{section.heading}</h2>}

          {section?.text && <p>{identifyAnchorAndAddTag(section.text)}</p>}

          {section?.image && (
            <img className="lesson-image" src={lessonImages[`../assets/images/${section.image.split(/[\\/]/).pop()}`]} alt={section.heading} />
          )}

          {section?.code && (
            <CodeBlock code={section.code} language={section?.language ?? "java"} />
          )}
        </section>
      ))}
      {lesson.code && <CodeBlock code={lesson.code} language="java" />}
      <p className="lesson-hint">Tip: use the “Copy” button to take the example into your editor.</p>
    </article>
  )
}
