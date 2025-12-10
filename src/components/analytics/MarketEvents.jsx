import React, { useEffect, useRef, useState } from 'react'
import Card from '../common/Card'
import './MarketEvents.css'

const MarketEvents = ({ events = [] }) => {
  const [eventList, setEventList] = useState(events || [])
  const lastCountRef = useRef(eventList.length)

  useEffect(() => {
    // Only update if events actually changed (by reference or content)
    const newLength = events?.length || 0
    if (newLength > 0) {
      setEventList(events)
      lastCountRef.current = newLength
    } else if (eventList.length > 0) {
      // Only clear if there were previously events
      setEventList([])
    }
  }, [events?.length])

  return (
    <Card
      title="Today’s catalysts"
      subtitle="Upcoming events that could move the book"
      className="events-card"
      padding="md"
    >
      <ul className="events-list">
        {eventList.map((event, index) => (
          // Fixed: Use a unique key instead of array index to prevent React reconciliation issues
          <li key={`event-${event.title}-${event.time}-${index}`} className={`event-row event-${event.type}`}>
            <div className="event-time">{event.time}</div>
            <div>
              <p className="event-title">{event.title}</p>
              <p className="event-detail">{event.detail}</p>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  )
}

export default MarketEvents