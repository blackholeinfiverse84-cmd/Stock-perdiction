import { useEffect, useCallback } from 'react'
import useDrawingStore from '../store/drawingStore'

/**
 * Custom hook for drawing tool functionality
 * Handles mouse events, keyboard shortcuts, and drawing logic
 */
const useDrawingTool = (canvasRef) => {
  const {
    activeTool,
    isDrawing,
    isLocked,
    magnetEnabled,
    startDrawing,
    updateDrawing,
    finishDrawing,
    cancelDrawing,
    deleteSelected,
  } = useDrawingStore()

  // Get canvas coordinates from mouse event
  const getCanvasCoordinates = useCallback((e) => {
    if (!canvasRef.current) return null
    
    const rect = canvasRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    
    return { x, y }
  }, [canvasRef])

  // Snap to nearest candle point (magnet feature)
  const snapToCandle = useCallback((point) => {
    if (!magnetEnabled) return point
    
    // TODO: Implement actual candle snapping logic based on chart data
    // For now, snap to nearest 10px grid
    return {
      x: Math.round(point.x / 10) * 10,
      y: Math.round(point.y / 10) * 10,
    }
  }, [magnetEnabled])

  // Handle mouse down - start drawing
  const handleMouseDown = useCallback((e) => {
    if (!activeTool || isLocked) return
    
    const point = getCanvasCoordinates(e)
    if (!point) return
    
    const snappedPoint = snapToCandle(point)
    startDrawing(snappedPoint)
  }, [activeTool, isLocked, getCanvasCoordinates, snapToCandle, startDrawing])

  // Handle mouse move - update drawing
  const handleMouseMove = useCallback((e) => {
    if (!isDrawing || !activeTool || isLocked) return
    
    const point = getCanvasCoordinates(e)
    if (!point) return
    
    const snappedPoint = snapToCandle(point)
    updateDrawing(snappedPoint)
  }, [isDrawing, activeTool, isLocked, getCanvasCoordinates, snapToCandle, updateDrawing])

  // Handle mouse up - finish drawing
  const handleMouseUp = useCallback(() => {
    if (!isDrawing) return
    finishDrawing()
  }, [isDrawing, finishDrawing])

  // Handle keyboard shortcuts
  const handleKeyDown = useCallback((e) => {
    // ESC - Cancel current drawing
    if (e.key === 'Escape') {
      cancelDrawing()
    }
    
    // Delete/Backspace - Delete selected drawing
    if (e.key === 'Delete' || e.key === 'Backspace') {
      deleteSelected()
    }
  }, [cancelDrawing, deleteSelected])

  // Setup event listeners
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    canvas.addEventListener('mousedown', handleMouseDown)
    canvas.addEventListener('mousemove', handleMouseMove)
    canvas.addEventListener('mouseup', handleMouseUp)
    canvas.addEventListener('mouseleave', handleMouseUp)
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      canvas.removeEventListener('mousedown', handleMouseDown)
      canvas.removeEventListener('mousemove', handleMouseMove)
      canvas.removeEventListener('mouseup', handleMouseUp)
      canvas.removeEventListener('mouseleave', handleMouseUp)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [canvasRef, handleMouseDown, handleMouseMove, handleMouseUp, handleKeyDown])

  return {
    isDrawing,
    activeTool,
  }
}

export default useDrawingTool
