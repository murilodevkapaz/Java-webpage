// src/pages/UMLDiagram.jsx
import { useState, useCallback, useEffect } from 'react'
import { Route, Routes } from 'react-router-dom'
import UMLCanvas from '../components/uml/UMLCanvas.jsx'
import UMLToolbar from '../components/uml/UMLToolbar.jsx'
import UMLPropertiesPanel from '../components/uml/UMLPropertiesPanel.jsx'

export default function UMLDiagram() {
    // src/pages/UMLDiagram.jsx — only the initial state changes, everything else stays identical

    const [nodes, setNodes] = useState([
        // ── Core domain ───────────────────────────────────────────
        {
            id: 'node-vehicle',
            type: 'abstract',
            x: 819,
            y: 331,
            name: 'Vehicle',
            fields: ['- id: String', '- speed: double'],
            methods: ['+ move(): void', '+ stop(): void', '+ getInfo(): String'],
        },
        {
            id: 'node-motorized',
            type: 'interface',
            x: 121,
            y: 9,
            name: 'Motorized',
            fields: [],
            methods: ['+ startEngine(): void', '+ stopEngine(): void'],
        },
        {
            id: 'node-electric',
            type: 'interface',
            x: 357,
            y: 9,
            name: 'Electric',
            fields: [],
            methods: ['+ charge(): void', '+ getBatteryLevel(): int'],
        },

        // ── Concrete vehicles ─────────────────────────────────────
        {
            id: 'node-car',
            type: 'class',
            x: 126,
            y: 313,
            name: 'Car',
            fields: ['- brand: String', '- doors: int'],
            methods: ['+ move(): void', '+ startEngine(): void', '+ stopEngine(): void'],
        },
        {
            id: 'node-truck',
            type: 'class',
            x: 481,
            y: 520,
            name: 'Truck',
            fields: ['- payload: double'],
            methods: ['+ move(): void', '+ startEngine(): void', '+ stopEngine(): void', '+ loadCargo(): void'],
        },
        {
            id: 'node-tesla',
            type: 'class',
            x: 569,
            y: 176,
            name: 'TeslaCar',
            fields: ['- batteryKwh: int', '- autopilot: boolean'],
            methods: ['+ move(): void', '+ charge(): void', '+ getBatteryLevel(): int', '+ startEngine(): void', '+ stopEngine(): void'],
        },

        // ── Supporting classes ────────────────────────────────────
        {
            id: 'node-engine',
            type: 'class',
            x: 126,
            y: 520,
            name: 'Engine',
            fields: ['- horsepower: int', '- type: String'],
            methods: ['+ start(): void', '+ stop(): void'],
        },
        {
            id: 'node-driver',
            type: 'class',
            x: 818,
            y: 520,
            name: 'Driver',
            fields: ['- name: String', '- license: String'],
            methods: ['+ drive(v: Vehicle): void', '+ getInfo(): String'],
        },
        {
            id: 'node-gps',
            type: 'class',
            x: 569,
            y: 9,
            name: 'GPSModule',
            fields: ['- latitude: double', '- longitude: double'],
            methods: ['+ getLocation(): String', '+ navigate(): void'],
        },

        // ── Enum ──────────────────────────────────────────────────
        {
            id: 'node-status',
            type: 'enum',
            x: 814,
            y: 153,
            name: 'VehicleStatus',
            fields: ['PARKED', 'MOVING', 'CHARGING', 'MAINTENANCE'],
            methods: [],
        },
    ])

    const [connections, setConnections] = useState([
        // Inheritance — Car, Truck, TeslaCar extend Vehicle
        { id: 'conn-1', from: 'node-car', to: 'node-vehicle', type: 'inheritance' },
        { id: 'conn-2', from: 'node-truck', to: 'node-vehicle', type: 'inheritance' },
        { id: 'conn-3', from: 'node-tesla', to: 'node-vehicle', type: 'inheritance' },

        // Implementation — Car & Truck implement Motorized
        { id: 'conn-4', from: 'node-car', to: 'node-motorized', type: 'implementation' },
        { id: 'conn-5', from: 'node-truck', to: 'node-motorized', type: 'implementation' },

        // Implementation — TeslaCar implements both Motorized & Electric
        { id: 'conn-6', from: 'node-tesla', to: 'node-motorized', type: 'implementation' },
        { id: 'conn-7', from: 'node-tesla', to: 'node-electric', type: 'implementation' },

        // Aggregation — Car has an Engine (engine can exist without car)
        { id: 'conn-8', from: 'node-car', to: 'node-engine', type: 'aggregation' },
        { id: 'conn-9', from: 'node-truck', to: 'node-engine', type: 'aggregation' },

        // Composition — TeslaCar contains GPSModule (gps dies with car)
        { id: 'conn-10', from: 'node-tesla', to: 'node-gps', type: 'composition' },

        // Association — Driver uses a Vehicle
        { id: 'conn-11', from: 'node-driver', to: 'node-vehicle', type: 'association' },

        // Dependency — Vehicle depends on VehicleStatus
        { id: 'conn-12', from: 'node-vehicle', to: 'node-status', type: 'dependency' },
    ])

    const [selectedId, setSelectedId] = useState(null)
    const [tool, setTool] = useState('select')
    const [connectingFrom, setConnectingFrom] = useState(null)
    const [connectionType, setConnectionType] = useState('inheritance')
    const [zoom, setZoom] = useState(1)
    const [pan, setPan] = useState({ x: 0, y: 0 })

    const selectedNode = nodes.find((n) => n.id === selectedId)
    const selectedConnection = connections.find((c) => c.id === selectedId)

    const addNode = useCallback((type) => {
        const id = `node-${Date.now()}`
        setNodes((prev) => [
            ...prev,
            {
                id,
                type,
                x: 80 + Math.random() * 300,
                y: 80 + Math.random() * 200,
                name:
                    type === 'interface'
                        ? 'NewInterface'
                        : type === 'abstract'
                            ? 'AbstractClass'
                            : type === 'enum'
                                ? 'NewEnum'
                                : 'NewClass',
                fields: type === 'interface' ? [] : ['- field: Type'],
                methods: ['+ method(): void'],
            },
        ])
        setSelectedId(id)
        setTool('select')
    }, [])

    // ── Move: receives absolute x, y from canvas drag ──────────
    const moveNode = useCallback((id, x, y) => {
        console.log(`Moving node ${id} to x: ${x}, y: ${y}`)
        setNodes((prev) =>
            prev.map((n) => (n.id === id ? { ...n, x, y } : n))
        )
    }, [])

    // ── Edit: receives property changes from the panel ──────────
    const editNode = useCallback((id, changes) => {
        setNodes((prev) =>
            prev.map((n) => (n.id === id ? { ...n, ...changes } : n))
        )
    }, [])

    const deleteSelected = useCallback(() => {
        if (!selectedId) return
        setNodes((prev) => prev.filter((n) => n.id !== selectedId))
        setConnections((prev) =>
            prev.filter(
                (c) => c.id !== selectedId && c.from !== selectedId && c.to !== selectedId
            )
        )
        setSelectedId(null)
    }, [selectedId])

    const handleNodeClick = useCallback(
        (id) => {
            if (tool === 'connect') {
                if (!connectingFrom) {
                    setConnectingFrom(id)
                } else if (connectingFrom !== id) {
                    const alreadyExists = connections.some(
                        (c) => c.from === connectingFrom && c.to === id && c.type === connectionType
                    )
                    if (!alreadyExists) {
                        setConnections((prev) => [
                            ...prev,
                            {
                                id: `conn-${Date.now()}`,
                                from: connectingFrom,
                                to: id,
                                type: connectionType,
                            },
                        ])
                    }
                    setConnectingFrom(null)
                    setTool('select')
                }
            } else {
                setSelectedId(id)
            }
        },
        [tool, connectingFrom, connectionType, connections]
    )

    const handleCanvasClick = useCallback(() => {
        if (tool === 'select') setSelectedId(null)
        if (tool === 'connect') setConnectingFrom(null)
    }, [tool])

    useEffect(() => {
        const handleKey = (e) => {
            if ((e.key === 'Delete' || e.key === 'Backspace') && selectedId) {
                const tag = document.activeElement?.tagName
                if (tag !== 'INPUT' && tag !== 'TEXTAREA') deleteSelected()
            }
            if (e.key === 'Escape') {
                setTool('select')
                setConnectingFrom(null)
                setSelectedId(null)
            }
        }
        window.addEventListener('keydown', handleKey)
        return () => window.removeEventListener('keydown', handleKey)
    }, [selectedId, deleteSelected])

    return (
        <div className="uml-page" style={{ width: '100%', height: '100vh', position: 'absolute', top: 0 }}>
            <div className="uml-header">
                <h1 className="uml-title">UML Diagram Builder</h1>
                <p className="uml-subtitle">
                    Design class diagrams visually — drag, connect, and annotate.
                </p>
            </div>

            <div className="uml-workspace">
                <UMLToolbar
                    tool={tool}
                    setTool={setTool}
                    connectionType={connectionType}
                    setConnectionType={setConnectionType}
                    connectingFrom={connectingFrom}
                    onAddNode={addNode}
                    onDelete={deleteSelected}
                    hasSelection={!!selectedId}
                    zoom={zoom}
                    setZoom={setZoom}
                    onResetView={() => {
                        setZoom(1)
                        setPan({ x: 0, y: 0 })
                    }}
                />

                <div className="uml-center">
                    <UMLCanvas
                        nodes={nodes}
                        connections={connections}
                        selectedId={selectedId}
                        connectingFrom={connectingFrom}
                        tool={tool}
                        zoom={zoom}
                        pan={pan}
                        setPan={setPan}
                        onNodeClick={handleNodeClick}
                        onNodeMove={moveNode}        // (id, x, y)  ← absolute position
                        onCanvasClick={handleCanvasClick}
                        onConnectionClick={(id) => {
                            setSelectedId(id)
                            setTool('select')
                        }}
                    />
                </div>

                <UMLPropertiesPanel
                    node={selectedNode}
                    connection={selectedConnection}
                    onUpdateNode={editNode}        // (id, { name, fields, methods })
                    onDelete={deleteSelected}
                />
            </div>
        </div>
    )
}