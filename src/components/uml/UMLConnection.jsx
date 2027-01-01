// src/components/uml/UMLConnection.jsx

const CONNECTION_STYLES = {
  inheritance: {
    stroke: 'var(--uml-line)',
    strokeDasharray: null,
    markerEnd: 'url(#arrow-inheritance)',
    label: 'extends',
  },
  implementation: {
    stroke: 'var(--uml-line)',
    strokeDasharray: '8 4',
    markerEnd: 'url(#arrow-implementation)',
    label: 'implements',
  },
  association: {
    stroke: 'var(--uml-line)',
    strokeDasharray: null,
    markerEnd: 'url(#arrow-association)',
    label: 'uses',
  },
  dependency: {
    stroke: 'var(--uml-line)',
    strokeDasharray: '5 3',
    markerEnd: 'url(#arrow-dependency)',
    label: 'depends',
  },
  aggregation: {
    stroke: 'var(--uml-line)',
    strokeDasharray: null,
    markerEnd: null,
    label: 'has',
    diamond: 'hollow',
  },
  composition: {
    stroke: 'var(--uml-line)',
    strokeDasharray: null,
    markerEnd: null,
    label: 'contains',
    diamond: 'filled',
  },
}

const DIAMOND_SIZE = 10

// Build the 4 polygon points for a diamond:
//   center  — the middle of the diamond
//   angle   — direction the TIP points (away from the node, along the line)
function getDiamondPoints(center, angleRad) {
  const cos = Math.cos(angleRad)
  const sin = Math.sin(angleRad)
  const s   = DIAMOND_SIZE
  const h   = s * 0.55   // half-width (side-to-side)

  // tip  = front point (away from node, along the line)
  // back = rear point  (toward node, touching the edge)
  // left / right = side points
  const tip   = { x: center.x + cos * s,  y: center.y + sin * s  }
  const back  = { x: center.x - cos * s,  y: center.y - sin * s  }
  const left  = { x: center.x - sin * h,  y: center.y + cos * h  }
  const right = { x: center.x + sin * h,  y: center.y - cos * h  }

  return `${tip.x},${tip.y} ${left.x},${left.y} ${back.x},${back.y} ${right.x},${right.y}`
}

// type Style = {
//   stroke: string,
//   strokeDasharray: string | null,
//   markerEnd: string | null,
//   label: string,
//   diamond?: 'hollow' | 'filled',
// }

export default function UMLConnection({ connection, from, to, selected, onClick }) {
  const style = CONNECTION_STYLES[connection.type] || CONNECTION_STYLES.association

  const mx = (from.x + to.x) / 2
  const my = (from.y + to.y) / 2

  const dx  = to.x - from.x
  const dy  = to.y - from.y
  const len = Math.sqrt(dx * dx + dy * dy) || 1

  const curve = len * 0.15
  const cx = mx - (dy / len) * curve
  const cy = my + (dx / len) * curve

  // Tangent angle at the FROM end (t=0 of the quadratic bezier)
  // = direction from the anchor point toward the control point
  const fromAngle = Math.atan2(cy - from.y, cx - from.x)

  // Offset the diamond center OUTWARD from the node edge by one full size
  // so its back tip sits exactly on the anchor and the body is outside
  const diamondCenter = style.diamond
    ? {
        x: from.x + Math.cos(fromAngle) * DIAMOND_SIZE,
        y: from.y + Math.sin(fromAngle) * DIAMOND_SIZE,
      }
    : null

  // The line should start at the FRONT tip of the diamond, not at the anchor
  const lineStart = style.diamond
    ? {
        x: from.x + Math.cos(fromAngle) * DIAMOND_SIZE * 2,
        y: from.y + Math.sin(fromAngle) * DIAMOND_SIZE * 2,
      }
    : from

  const d = style.diamond
    ? `M ${lineStart.x} ${lineStart.y} Q ${cx} ${cy} ${to.x} ${to.y}`
    : `M ${from.x} ${from.y} Q ${cx} ${cy} ${to.x} ${to.y}`

  const lineColor = selected ? 'var(--accent)' : style.stroke

  return (
    <g
      className="uml-connection"
      onClick={(e) => { e.stopPropagation(); onClick() }}
    >
      {/* Hit area */}
      <path
        d={d}
        fill="none"
        stroke="transparent"
        strokeWidth="12"
        style={{ cursor: 'pointer' }}
      />

      {/* Line — starts from diamond tip, not the anchor */}
      <path
        d={d}
        fill="none"
        stroke={lineColor}
        strokeWidth={selected ? 2.5 : 1.8}
        strokeDasharray={style.strokeDasharray ?? undefined}
        markerEnd={style.markerEnd ?? undefined}
      />

      {/* Diamond polygon — fully outside the node */}
      {style.diamond && diamondCenter && (
        <polygon
          points={getDiamondPoints(diamondCenter, fromAngle)}
          fill={style.diamond === 'filled' ? 'var(--uml-line)' : 'none'}
          stroke={lineColor}
          strokeWidth="1.5"
          pointerEvents="none"
        />
      )}

      {/* Label */}
      <text
        x={cx} y={cy - 6}
        textAnchor="middle"
        fontSize="10"
        fill="var(--uml-label)"
        fontStyle="italic"
        pointerEvents="none"
      >
        {style.label}
      </text>

      {/* Selected highlight */}
      {selected && (
        <path
          d={d}
          fill="none"
          stroke="var(--accent)"
          strokeWidth="5"
          strokeOpacity="0.2"
          pointerEvents="none"
        />
      )}
    </g>
  )
}