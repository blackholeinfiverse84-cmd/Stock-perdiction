import React, { useRef, useEffect, forwardRef } from 'react'
import useDrawingTool from '../../hooks/useDrawingTool'
import useDrawingStore from '../../store/drawingStore'
import { useChartDrawing } from '../../hooks/useChartDrawing'

/**
 * Drawing Canvas Component
 * Renders all drawings on top of the chart
 */
const DrawingCanvas = forwardRef(({ chartRef, onPointSelect }, ref) => {
  const canvasRef = useRef(null)
  const {
    drawings,
    currentDrawing,
    selectedDrawing,
    isVisible,
    strokeColor,
    strokeWidth,
    fillColor,
  } = useDrawingStore()
  
  // Use drawing tool hook for mouse events
  useDrawingTool(canvasRef)

  // Resize canvas when chart changes
  useEffect(() => {
    const resizeCanvas = () => {
      if (!chartRef?.current || !canvasRef.current) return
      
      const chartRect = chartRef.current.getBoundingClientRect()
      canvasRef.current.width = chartRect.width
      canvasRef.current.height = chartRect.height
    }
    
    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)
    
    return () => window.removeEventListener('resize', resizeCanvas)
  }, [chartRef])

  // Draw all elements on canvas
  useEffect(() => {
    if (!canvasRef.current || !isVisible) return
    
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    
    // Draw completed drawings
    drawings.forEach(drawing => {
      if (!drawing.visible) return
      drawElement(ctx, drawing)
    })
    
    // Draw current drawing in progress
    if (currentDrawing) {
      drawElement(ctx, currentDrawing)
    }
    
    // Highlight selected drawing
    if (selectedDrawing) {
      highlightElement(ctx, selectedDrawing)
    }
  }, [drawings, currentDrawing, selectedDrawing, isVisible, strokeColor, strokeWidth, fillColor])

  // Draw a single element based on its type
  const drawElement = (ctx, element) => {
    if (!element.points || element.points.length === 0) return
    
    ctx.strokeStyle = element.strokeColor || strokeColor
    ctx.fillStyle = element.fillColor || fillColor
    ctx.lineWidth = element.strokeWidth || strokeWidth
    
    switch (element.tool) {
      case 'line':
      case 'trendline':
        drawLine(ctx, element.points)
        break
        
      case 'brush':
        drawFreehand(ctx, element.points)
        break
        
      case 'path':
        drawPath(ctx, element.points)
        break
        
      case 'rectangle':
        drawRectangle(ctx, element.points)
        break
        
      case 'circle':
        drawCircle(ctx, element.points)
        break
        
      case 'arrow':
        drawArrow(ctx, element.points)
        break
        
      case 'text':
        drawText(ctx, element)
        break
        
      case 'emoji':
        drawEmoji(ctx, element)
        break
        
      default:
        break
    }
  }

  // Highlight selected element
  const highlightElement = (ctx, element) => {
    if (!element.points || element.points.length === 0) return
    
    ctx.save()
    ctx.strokeStyle = '#3b82f6'
    ctx.lineWidth = 2
    ctx.setLineDash([5, 5])
    
    // Draw bounding box around element
    const bounds = getElementBounds(element)
    if (bounds) {
      ctx.strokeRect(bounds.x, bounds.y, bounds.width, bounds.height)
    }
    
    ctx.restore()
  }

  // Get element bounding box
  const getElementBounds = (element) => {
    if (!element.points || element.points.length === 0) return null
    
    let minX = Infinity, minY = Infinity
    let maxX = -Infinity, maxY = -Infinity
    
    element.points.forEach(point => {
      minX = Math.min(minX, point.x)
      minY = Math.min(minY, point.y)
      maxX = Math.max(maxX, point.x)
      maxY = Math.max(maxY, point.y)
    })
    
    return {
      x: minX - 5,
      y: minY - 5,
      width: maxX - minX + 10,
      height: maxY - minY + 10
    }
  }

  // Drawing primitives
  const drawLine = (ctx, points) => {
    if (points.length < 2) return
    
    ctx.beginPath()
    ctx.moveTo(points[0].x, points[0].y)
    ctx.lineTo(points[1].x, points[1].y)
    ctx.stroke()
  }

  const drawFreehand = (ctx, points) => {
    if (points.length < 2) return
    
    ctx.beginPath()
    ctx.moveTo(points[0].x, points[0].y)
    
    for (let i = 1; i < points.length; i++) {
      ctx.lineTo(points[i].x, points[i].y)
    }
    
    ctx.stroke()
  }

  const drawPath = (ctx, points) => {
    if (points.length < 2) return
    
    ctx.beginPath()
    ctx.moveTo(points[0].x, points[0].y)
    
    for (let i = 1; i < points.length; i++) {
      ctx.lineTo(points[i].x, points[i].y)
    }
    
    ctx.stroke()
  }

  const drawRectangle = (ctx, points) => {
    if (points.length < 2) return
    
    const x = Math.min(points[0].x, points[1].x)
    const y = Math.min(points[0].y, points[1].y)
    const width = Math.abs(points[1].x - points[0].x)
    const height = Math.abs(points[1].y - points[0].y)
    
    ctx.fillRect(x, y, width, height)
    ctx.strokeRect(x, y, width, height)
  }

  const drawCircle = (ctx, points) => {
    if (points.length < 2) return
    
    const centerX = (points[0].x + points[1].x) / 2
    const centerY = (points[0].y + points[1].y) / 2
    const radius = Math.sqrt(
      Math.pow(points[1].x - points[0].x, 2) + 
      Math.pow(points[1].y - points[0].y, 2)
    ) / 2
    
    ctx.beginPath()
    ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI)
    ctx.fill()
    ctx.stroke()
  }

  const drawArrow = (ctx, points) => {
    if (points.length < 2) return
    
    // Draw line
    ctx.beginPath()
    ctx.moveTo(points[0].x, points[0].y)
    ctx.lineTo(points[1].x, points[1].y)
    ctx.stroke()
    
    // Draw arrowhead
    const angle = Math.atan2(points[1].y - points[0].y, points[1].x - points[0].x)
    const headLength = 10
    
    ctx.beginPath()
    ctx.moveTo(points[1].x, points[1].y)
    ctx.lineTo(
      points[1].x - headLength * Math.cos(angle - Math.PI / 6),
      points[1].y - headLength * Math.sin(angle - Math.PI / 6)
    )
    ctx.lineTo(
      points[1].x - headLength * Math.cos(angle + Math.PI / 6),
      points[1].y - headLength * Math.sin(angle + Math.PI / 6)
    )
    ctx.closePath()
    ctx.fill()
  }

  const drawText = (ctx, element) => {
    if (!element.text) return
    
    ctx.font = `${element.fontSize || 14}px Arial`
    ctx.fillStyle = element.strokeColor || strokeColor
    ctx.fillText(element.text, element.points[0].x, element.points[0].y)
  }

  const drawEmoji = (ctx, element) => {
    if (!element.emoji) return
    
    ctx.font = '24px Arial'
    ctx.fillText(element.emoji, element.points[0].x, element.points[0].y)
  }

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        pointerEvents: 'auto',
        cursor: 'crosshair',
      }}
    />
  )
})

export default DrawingCanvas
