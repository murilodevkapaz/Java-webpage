// src/components/uml/UMLCanvas.jsx
import { useRef, useState, useEffect, useCallback } from 'react'
import UMLNode from './UMLNode.jsx'
import UMLConnection from './UMLConnection.jsx'

export default function UMLCanvas({
  nodes,
  connections,
  selectedId,
  connectingFrom,
  tool,
  zoom,
  pan,
  setPan,
  onNodeClick,
  onNodeMove,
  onCanvasClick,
  onConnectionClick,
}) {
  const svgRef = useRef(null)
  const stateRef = useRef({
    dragging: null,   // { id, startMouseX, startMouseY, startNodeX, startNodeY }
    panning: false,
    panStartX: 0,
    panStartY: 0,
    pan: pan,
    zoom: zoom,
    nodes: nodes,
    tool: tool,
  })

  // Keep stateRef in sync every render — no stale closures possible
  stateRef.current.pan   = pan
  stateRef.current.zoom  = zoom
  stateRef.current.nodes = nodes
  stateRef.current.tool  = tool

  const [mousePos, setMousePos] = useState(null)

  const getSVGPoint = useCallback((clientX, clientY) => {
    const rect = svgRef.current.getBoundingClientRect()
    const s = stateRef.current
    return {
      x: (clientX - rect.left - s.pan.x) / s.zoom,
      y: (clientY - rect.top  - s.pan.y) / s.zoom,
    }
  }, [])

  // Single global mousemove + mouseup, registered once, reads from stateRef
  useEffect(() => {
    const onMouseMove = (e) => {
      const s = stateRef.current

      if (s.panning) {
        setPan({
          x: e.clientX - s.panStartX,
          y: e.clientY - s.panStartY,
        })
        return
      }

      if (s.dragging) {
        const pt = getSVGPoint(e.clientX, e.clientY)
        const dx = pt.x - s.dragging.startMouseX
        const dy = pt.y - s.dragging.startMouseY
        onNodeMove(
          s.dragging.id,
          s.dragging.startNodeX + dx,
          s.dragging.startNodeY + dy,
        )
        return
      }
    }

    const onMouseUp = () => {
      stateRef.current.dragging = null
      stateRef.current.panning  = false
    }

    window.addEventListener('mousemove', onMouseMove)
    window.addEventListener('mouseup',   onMouseUp)
    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mouseup',   onMouseUp)
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []) // ← intentionally empty: we never want to re-register

  const handleNodeMouseDown = useCallback((e, node) => {
    if (stateRef.current.tool !== 'select') return
    e.stopPropagation()
    e.preventDefault()
    const pt = getSVGPoint(e.clientX, e.clientY)
    stateRef.current.dragging = {
      id:           node.id,
      startMouseX:  pt.x,
      startMouseY:  pt.y,
      startNodeX:   node.x,
      startNodeY:   node.y,
    }
  }, [getSVGPoint])

  const handleNodeClick = useCallback((e, nodeId) => {
    e.stopPropagation()
    if (stateRef.current.dragging) return
    onNodeClick(nodeId)
  }, [onNodeClick])

  const handleCanvasMouseDown = useCallback((e) => {
    if (stateRef.current.tool === 'pan' || e.button === 1) {
      stateRef.current.panning   = true
      stateRef.current.panStartX = e.clientX - stateRef.current.pan.x
      stateRef.current.panStartY = e.clientY - stateRef.current.pan.y
      e.preventDefault()
    }
  }, [])

  const getNodeCenter = useCallback((nodeId) => {
    const node = stateRef.current.nodes.find((n) => n.id === nodeId)
    if (!node) return { x: 0, y: 0 }
    const headerH = node.type === 'class' ? 44 : 56
    const totalH  = headerH + (node.fields.length + node.methods.length) * 22 + 8
    return { x: node.x + 90, y: node.y + totalH / 2 }
  }, [])

  const getNodeAnchor = useCallback((nodeId, targetX, targetY) => {
    const node = stateRef.current.nodes.find((n) => n.id === nodeId)
    if (!node) return { x: 0, y: 0 }
    const w       = 180
    const headerH = node.type === 'class' ? 44 : 56
    const h       = headerH + (node.fields.length + node.methods.length) * 22 + 8
    const cx      = node.x + w / 2
    const cy      = node.y + h / 2
    const dx      = targetX - cx
    const dy      = targetY - cy
    if (Math.abs(dx) < 0.001 && Math.abs(dy) < 0.001) return { x: cx, y: node.y }
    const scale   = Math.min(Math.abs((w / 2) / dx), Math.abs((h / 2) / dy))
    return { x: cx + dx * scale, y: cy + dy * scale }
  }, [])

  const connectingFromCenter = connectingFrom ? getNodeCenter(connectingFrom) : null

  return (
    <svg
      ref={svgRef}
      className={`uml-canvas ${tool === 'pan' ? 'uml-canvas--pan' : ''} ${connectingFrom ? 'uml-canvas--connecting' : ''}`}
      onMouseDown={handleCanvasMouseDown}
      onMouseMove={(e) => {
        if (connectingFrom) {
          setMousePos(getSVGPoint(e.clientX, e.clientY))
        }
      }}
      onClick={(e) => {
        if (
          e.target === svgRef.current ||
          e.target.classList.contains('uml-canvas-bg')
        ) {
          onCanvasClick()
        }
      }}
    >
      <defs>
        <pattern
          id="grid"
          width={20 * zoom} height={20 * zoom}
          patternUnits="userSpaceOnUse"
          x={pan.x % (20 * zoom)} y={pan.y % (20 * zoom)}
        >
          <path
            d={`M ${20 * zoom} 0 L 0 0 0 ${20 * zoom}`}
            fill="none" stroke="var(--uml-grid)" strokeWidth="0.5"
          />
        </pattern>
        <pattern
          id="grid-major"
          width={100 * zoom} height={100 * zoom}
          patternUnits="userSpaceOnUse"
          x={pan.x % (100 * zoom)} y={pan.y % (100 * zoom)}
        >
          <rect width={100 * zoom} height={100 * zoom} fill="url(#grid)" />
          <path
            d={`M ${100 * zoom} 0 L 0 0 0 ${100 * zoom}`}
            fill="none" stroke="var(--uml-grid-major)" strokeWidth="1"
          />
        </pattern>

        <marker id="arrow-inheritance" markerWidth="12" markerHeight="12" refX="10" refY="5" orient="auto">
          <polygon points="0 0, 10 5, 0 10" fill="none" stroke="var(--uml-line)" strokeWidth="1.5" />
        </marker>
        <marker id="arrow-implementation" markerWidth="12" markerHeight="12" refX="10" refY="5" orient="auto">
          <polygon points="0 0, 10 5, 0 10" fill="none" stroke="var(--uml-line)" strokeWidth="1.5" />
        </marker>
        <marker id="arrow-association" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto">
          <path d="M 0 0 L 9 5 L 0 10" fill="none" stroke="var(--uml-line)" strokeWidth="1.5" />
        </marker>
        <marker id="arrow-dependency" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto">
          <path d="M 0 0 L 9 5 L 0 10" fill="none" stroke="var(--uml-line)" strokeWidth="1.5" />
        </marker>
        <marker id="arrow-aggregation" markerWidth="14" markerHeight="10" refX="13" refY="5" orient="auto">
          <polygon points="0 5, 6 0, 12 5, 6 10" fill="white" stroke="var(--uml-line)" strokeWidth="1.5" />
        </marker>
        <marker id="arrow-composition" markerWidth="14" markerHeight="10" refX="13" refY="5" orient="auto">
          <polygon points="0 5, 6 0, 12 5, 6 10" fill="var(--uml-line)" stroke="var(--uml-line)" strokeWidth="1.5" />
        </marker>
      </defs>

      <rect className="uml-canvas-bg" width="100%" height="100%" fill="url(#grid-major)" />

      <g transform={`translate(${pan.x}, ${pan.y}) scale(${zoom})`}>
        {connections.map((conn) => {
          const fromCenter = getNodeCenter(conn.from)
          const toCenter   = getNodeCenter(conn.to)
          const fromAnchor = getNodeAnchor(conn.from, toCenter.x,   toCenter.y)
          const toAnchor   = getNodeAnchor(conn.to,   fromCenter.x, fromCenter.y)
          return (
            <UMLConnection
              key={conn.id}
              connection={conn}
              from={fromAnchor}
              to={toAnchor}
              selected={selectedId === conn.id}
              onClick={() => onConnectionClick(conn.id)}
            />
          )
        })}

        {connectingFrom && mousePos && connectingFromCenter && (
          <line
            x1={connectingFromCenter.x} y1={connectingFromCenter.y}
            x2={mousePos.x}            y2={mousePos.y}
            stroke="var(--accent)" strokeWidth="2"
            strokeDasharray="6 3" pointerEvents="none"
          />
        )}

        {nodes.map((node) => (
          <UMLNode
            key={node.id}
            node={node}
            selected={selectedId === node.id}
            isConnectingFrom={connectingFrom === node.id}
            isConnectTarget={!!connectingFrom && connectingFrom !== node.id}
            tool={tool}
            onMouseDown={(e) => handleNodeMouseDown(e, node)}
            onClick={(e) => handleNodeClick(e, node.id)}
          />
        ))}
      </g>
    </svg>
  )
}