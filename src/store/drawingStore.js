import { create } from 'zustand'

/**
 * Drawing Store - Manages all drawing state and tools
 * Tools: line, brush, path, channel, trendline, text, emoji, ruler, rectangle, circle, arrow
 */
const useDrawingStore = create((set, get) => ({
  // Active tool
  activeTool: null,
  
  // All drawings on canvas
  drawings: [],
  
  // Current drawing in progress
  currentDrawing: null,
  
  // Selected drawing for editing
  selectedDrawing: null,
  
  // Tool settings
  strokeColor: '#3b82f6',
  strokeWidth: 2,
  fillColor: 'transparent',
  fontSize: 14,
  
  // Canvas state
  isDrawing: false,
  isLocked: false,
  isVisible: true,
  magnetEnabled: false,
  
  // Actions
  setActiveTool: (tool) => set({ activeTool: tool }),
  
  setStrokeColor: (color) => set({ strokeColor: color }),
  
  setStrokeWidth: (width) => set({ strokeWidth: width }),
  
  setFillColor: (color) => set({ fillColor: color }),
  
  setFontSize: (size) => set({ fontSize: size }),
  
  startDrawing: (point) => set({ 
    isDrawing: true,
    currentDrawing: {
      id: Date.now().toString(),
      tool: get().activeTool,
      points: [point],
      strokeColor: get().strokeColor,
      strokeWidth: get().strokeWidth,
      fillColor: get().fillColor,
      fontSize: get().fontSize,
      timestamp: new Date().toISOString(),
      locked: false,
      visible: true,
    }
  }),
  
  updateDrawing: (point) => {
    const { currentDrawing, activeTool } = get()
    if (!currentDrawing) return
    
    set({
      currentDrawing: {
        ...currentDrawing,
        points: activeTool === 'brush' || activeTool === 'path'
          ? [...currentDrawing.points, point]
          : [currentDrawing.points[0], point]
      }
    })
  },
  
  finishDrawing: () => {
    const { currentDrawing, drawings } = get()
    if (!currentDrawing) return
    
    set({
      drawings: [...drawings, currentDrawing],
      currentDrawing: null,
      isDrawing: false,
    })
  },
  
  cancelDrawing: () => set({ 
    currentDrawing: null, 
    isDrawing: false 
  }),
  
  selectDrawing: (id) => {
    const drawing = get().drawings.find(d => d.id === id)
    set({ selectedDrawing: drawing })
  },
  
  deleteDrawing: (id) => {
    const { drawings, selectedDrawing } = get()
    set({ 
      drawings: drawings.filter(d => d.id !== id),
      selectedDrawing: selectedDrawing?.id === id ? null : selectedDrawing
    })
  },
  
  deleteSelected: () => {
    const { selectedDrawing } = get()
    if (selectedDrawing) {
      get().deleteDrawing(selectedDrawing.id)
    }
  },
  
  clearAllDrawings: () => set({ 
    drawings: [], 
    selectedDrawing: null,
    currentDrawing: null 
  }),
  
  toggleLock: () => {
    const { selectedDrawing, drawings } = get()
    if (!selectedDrawing) {
      set({ isLocked: !get().isLocked })
      return
    }
    
    set({
      drawings: drawings.map(d => 
        d.id === selectedDrawing.id 
          ? { ...d, locked: !d.locked }
          : d
      ),
      selectedDrawing: { ...selectedDrawing, locked: !selectedDrawing.locked }
    })
  },
  
  toggleVisibility: () => set({ isVisible: !get().isVisible }),
  
  toggleMagnet: () => set({ magnetEnabled: !get().magnetEnabled }),
  
  addText: (point, text) => {
    const { drawings, strokeColor, fontSize } = get()
    set({
      drawings: [...drawings, {
        id: Date.now().toString(),
        tool: 'text',
        points: [point],
        text,
        strokeColor,
        fontSize,
        timestamp: new Date().toISOString(),
        locked: false,
        visible: true,
      }]
    })
  },
  
  addEmoji: (point, emoji) => {
    const { drawings } = get()
    set({
      drawings: [...drawings, {
        id: Date.now().toString(),
        tool: 'emoji',
        points: [point],
        emoji,
        timestamp: new Date().toISOString(),
        locked: false,
        visible: true,
      }]
    })
  },
  
  addShape: (shapeType, point) => {
    set({ 
      activeTool: shapeType,
      currentDrawing: null 
    })
  },
}))

export default useDrawingStore
