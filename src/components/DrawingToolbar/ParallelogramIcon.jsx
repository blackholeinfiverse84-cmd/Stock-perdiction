import React from 'react'

/**
 * Custom Parallelogram Icon for Parallel Channel Tool
 */
const ParallelogramIcon = ({ size = 24, ...props }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M3 6h18M3 18h18M8 3l8 3-8 3M8 15l8 3-8 3" />
    </svg>
  )
}

export default ParallelogramIcon
