import { trips } from '../data/trips.js'
import { getDestinationById } from './destinations.js'

export function getTripById(id) {
  return trips.find((trip) => trip.id === id)
}

export function getTripCategories() {
  return [...new Set(trips.map((trip) => trip.category))]
}

export function filterTrips({ search = '', category = '', destination = '' } = {}) {
  const query = search.trim().toLowerCase()

  return trips.filter((trip) => {
    const matchesCategory = !category || trip.category === category
    const matchesDestination = !destination || trip.destination === destination
    const matchesSearch =
      !query ||
      [trip.title, trip.titleAr, trip.location, trip.locationAr, trip.description, trip.descriptionAr, trip.category]
        .join(' ')
        .toLowerCase()
        .includes(query)

    return matchesCategory && matchesDestination && matchesSearch
  })
}

export function getTripDestinations() {
  return [...new Set(trips.map((trip) => trip.destination))]
    .map(getDestinationById)
    .filter(Boolean)
}
