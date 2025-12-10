import React, { useState } from 'react'
import { 
  Minus, 
  Pencil, 
  GitBranch, 
  Square, 
  TrendingUp, 
  Type, 
  Smile, 
  Ruler, 
  Plus, 
  Trash2,
  Circle,
  ArrowRight
} from 'lucide-react'
import ParallelogramIcon from './ParallelogramIcon'
import './DrawingToolbar.css'

/**
 * Drawing Toolbar Component
 * Vertical tool palette for chart annotations
 */
const DrawingToolbar = ({ activeTool, setActiveTool, style }) => {
  const [showShapeMenu, setShowShapeMenu] = useState(false)
  
  const tools = [
    { id: 'line', icon: Minus, label: 'Line', shortcut: 'L' },
    { id: 'brush', icon: Pencil, label: 'Brush', shortcut: 'B' },
    { id: 'path', icon: GitBranch, label: 'Path', shortcut: 'P' },
    { id: 'channel', icon: ParallelogramIcon, label: 'Parallel Channel', shortcut: 'C' },
    { id: 'trendline', icon: TrendingUp, label: 'Trendline', shortcut: 'T' },
    { id: 'text', icon: Type, label: 'Text', shortcut: 'A' },
    { id: 'emoji', icon: Smile, label: 'Emoji', shortcut: 'E' },
    { id: 'ruler', icon: Ruler, label: 'Ruler', shortcut: 'R' },
  ]

  const shapes = [
    { id: 'rectangle', icon: Square, label: 'Rectangle' },
    { id: 'circle', icon: Circle, label: 'Circle' },
    { id: 'arrow', icon: ArrowRight, label: 'Arrow' },
  ]

  const handleToolClick = (toolId) => {
    if (toolId === 'text') {
      // For text tool, we'll need to prompt for text input
      const text = prompt('Enter text:')
      if (text) {
        setActiveTool(toolId)
      }
      return
    }
    
    if (toolId === 'emoji') {
      // For emoji tool, show emoji picker (simplified)
      const emoji = prompt('Enter emoji:', '📈')
      if (emoji) {
        setActiveTool(toolId)
      }
      return
    }
    
    // For delete tool, we need to handle it specially
    if (toolId === 'delete') {
      setActiveTool('delete')
      return
    }
    
    setActiveTool(activeTool === toolId ? null : toolId)
  }

  const handleShapeSelect = (shapeId) => {
    setActiveTool(shapeId)
    setShowShapeMenu(false)
  }

  const deleteSelected = () => {
    // Set the active tool to delete mode
    setActiveTool('delete')
  }

  const clearAllDrawings = () => {
    if (confirm('Clear all drawings?')) {
      // In a full implementation, this would clear all drawings
      console.log('Clear all drawings')
      // We would need to call a function to clear all drawings from the store
    }
  }

  return (
    <div className="drawing-toolbar" style={style}>
      {/* Main Drawing Tools */}
      <div className="toolbar-section">
        {tools.map((tool) => {
          const Icon = tool.icon
          return (
            <button
              key={tool.id}
              className={`toolbar-button ${activeTool === tool.id ? 'active' : ''}`}
              onClick={() => handleToolClick(tool.id)}
              title={`${tool.label} (${tool.shortcut})`}
            >
              <Icon size={18} />
            </button>
          )
        })}
      </div>

      {/* Divider */}
      <div className="toolbar-divider" />

      {/* Add Element (Shapes) */}
      <div className="toolbar-section">
        <div className="shape-menu-container">
          <button
            className={`toolbar-button ${showShapeMenu ? 'active' : ''}`}
            onClick={() => setShowShapeMenu(!showShapeMenu)}
            title="Add Element"
          >
            <Plus size={18} />
          </button>
          
          {showShapeMenu && (
            <div className="shape-menu">
              {shapes.map((shape) => {
                const Icon = shape.icon
                return (
                  <button
                    key={shape.id}
                    className={`shape-menu-item ${activeTool === shape.id ? 'active' : ''}`}
                    onClick={() => handleShapeSelect(shape.id)}
                    title={shape.label}
                  >
                    <Icon size={16} />
                    <span>{shape.label}</span>
                  </button>
                )
              })}
            </div>
          )}
        </div>
      </div>

      {/* Divider */}
      <div className="toolbar-divider" />

      {/* Utility Tools */}
      <div className="toolbar-section">
        <button
          className="toolbar-button delete-button"
          onClick={deleteSelected}
          title="Delete Selected (Del)"
        >
          <Trash2 size={18} />
        </button>
      </div>

      {/* Clear All Button (at bottom) */}
      <div className="toolbar-section toolbar-footer">
        <button
          className="toolbar-button clear-all-button"
          onClick={() => {
            if (confirm('Clear all drawings?')) {
              clearAllDrawings()
            }
          }}
          title="Clear All Drawings"
        >
          <Trash2 size={16} />
          <span className="clear-text">Clear</span>
        </button>
      </div>
    </div>
  )
}

export default DrawingToolbar
