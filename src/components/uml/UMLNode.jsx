
const NODE_WIDTH = 180
const ROW_HEIGHT = 22
const PADDING = 8

function getHeaderHeight(type) {
  return type === 'interface' || type === 'abstract' || type === 'enum' ? 56 : 44
}

export default function UMLNode({
  node,
  selected,
  isConnectingFrom,
  isConnectTarget,
  tool,
  onMouseDown,
  onClick,
}) {
  const headerH = getHeaderHeight(node.type)
  const bodyRows = node.fields.length + node.methods.length
  const dividerY = headerH + node.fields.length * ROW_HEIGHT
  const totalH   = headerH + bodyRows * ROW_HEIGHT + PADDING

  const headerColor =
    node.type === 'interface' ? 'var(--uml-interface-header)'
    : node.type === 'abstract' ? 'var(--uml-abstract-header)'
    : node.type === 'enum'     ? 'var(--uml-enum-header)'
    : 'var(--uml-class-header)'

  const borderColor = selected        ? 'var(--accent)'
    : isConnectingFrom                ? 'var(--uml-connect-from)'
    : isConnectTarget                 ? 'var(--uml-connect-target)'
    : 'var(--uml-border)'

  const strokeWidth = selected || isConnectingFrom || isConnectTarget ? 2.5 : 1.5

  return (
    <g
      className="uml-node"
      transform={`translate(${node.x}, ${node.y})`}
      onMouseDown={onMouseDown}
      onClick={onClick}
      style={{
        cursor: tool === 'select' ? 'grab' : tool === 'connect' ? 'crosshair' : 'default',
      }}
    >
      {/* Shadow */}
      <rect x="3" y="3" width={NODE_WIDTH} height={totalH} rx="6" fill="rgba(0,0,0,0.12)" />

      {/* Body */}
      <rect
        width={NODE_WIDTH} height={totalH} rx="6"
        fill="var(--uml-node-bg)" stroke={borderColor} strokeWidth={strokeWidth}
      />

      {/* Header */}
      <rect width={NODE_WIDTH} height={headerH} rx="6" fill={headerColor} />
      <rect y={headerH - 6} width={NODE_WIDTH} height={6} fill={headerColor} />

      {/* Stereotype */}
      {node.type !== 'class' && (
        <text x={NODE_WIDTH / 2} y={18} textAnchor="middle" fontSize="10"
          fill="var(--uml-header-text)" fontStyle="italic">
          {node.type === 'interface' ? '«interface»'
            : node.type === 'abstract' ? '«abstract»' : '«enum»'}
        </text>
      )}

      {/* Name */}
      <text
        x={NODE_WIDTH / 2}
        y={node.type === 'class' ? 26 : 36}
        textAnchor="middle" fontSize="13" fontWeight="700"
        fill="var(--uml-header-text)"
        fontStyle={node.type === 'abstract' ? 'italic' : 'normal'}
      >
        {node.name.length > 18 ? node.name.slice(0, 16) + '…' : node.name}
      </text>

      {/* Fields */}
      {node.fields.length > 0 && (
        <>
          <line x1="0" y1={headerH} x2={NODE_WIDTH} y2={headerH}
            stroke="var(--uml-border)" strokeWidth="1" />
          {node.fields.map((field, i) => (
            <text key={i} x={8} y={headerH + (i + 0.72) * ROW_HEIGHT}
              fontSize="11" fill="var(--uml-text)" fontFamily="monospace">
              {field.length > 22 ? field.slice(0, 20) + '…' : field}
            </text>
          ))}
        </>
      )}

      {/* Methods */}
      {node.methods.length > 0 && (
        <>
          <line x1="0" y1={dividerY} x2={NODE_WIDTH} y2={dividerY}
            stroke="var(--uml-border)" strokeWidth="1" />
          {node.methods.map((method, i) => (
            <text key={i} x={8} y={dividerY + (i + 0.72) * ROW_HEIGHT}
              fontSize="11" fill="var(--uml-text)" fontFamily="monospace">
              {method.length > 22 ? method.slice(0, 20) + '…' : method}
            </text>
          ))}
        </>
      )}

      {/* Selection ring */}
      {selected && (
        <rect x="-3" y="-3" width={NODE_WIDTH + 6} height={totalH + 6} rx="8"
          fill="none" stroke="var(--accent)" strokeWidth="1.5"
          strokeDasharray="5 3" pointerEvents="none" />
      )}
    </g>
  )
}