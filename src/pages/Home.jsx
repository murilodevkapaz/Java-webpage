import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <article className="article">
      <div className="eyebrow">STUDY NOTEBOOK</div>
      <h1>Learn Java one step at a time.</h1>
      <p className="lead">A simple place to organize your notes, examples, and discoveries while learning Java.</p>
      <div className="callout"><strong>This site is yours.</strong> Edit the menu in <code>src/data/lessons.js</code> and create lessons as you progress.</div>
      <h2>Where to start</h2>
      <p>Start with the first program, then move through the fundamentals. The sidebar topics can be reorganized and expanded.</p>
      <Link className="primary-link" to="/fundamentos/primeiro-programa">Open first lesson <span>→</span></Link>
      <h2>How to add a lesson</h2>
      <ol>
        <li>Add the title and path to <code>navigation</code> in <code>src/data/lessons.js</code>.</li>
        <li>Create the corresponding content in <code>lessonContent</code>, using the path without the leading slash as the key.</li>
        <li>For code, set the <code>code</code> property; the component applies the Dracula theme automatically.</li>
      </ol>
    </article>
  )
}
