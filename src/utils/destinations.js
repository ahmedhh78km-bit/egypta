import { destinations } from '../data/destinations.js'
import { trips } from '../data/trips.js'

export function getDestinationById(id) {
  return destinations.find((destination) => destination.id === id)
}

export function getDestinationsByIds(ids = []) {
  return ids.map(getDestinationById).filter(Boolean)
}

export function getTripsByDestination(destinationId) {
  return trips.filter((trip) => trip.destination === destinationId)
}
