// Demo booking storage & payment simulation — front-end only.
// Bookings live in localStorage purely for demonstration; they are NOT
// real reservations and hold no payment credentials.

const BOOKINGS_KEY = 'egypta_bookings'
const RESULT_KEY = 'egypta_last_result'
const MAX_BOOKINGS = 50

export function generateReference() {
  const stamp = Date.now().toString(36).toUpperCase()
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase()
  return `EGY-${stamp}-${rand}`
}

export function getBookings() {
  try {
    const raw = localStorage.getItem(BOOKINGS_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function saveBooking(booking) {
  const bookings = getBookings()
  bookings.unshift(booking)
  try {
    localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings.slice(0, MAX_BOOKINGS)))
  } catch {
    // Storage unavailable (private mode/quota) — demo continues without persistence.
  }
}

export function setLastResult(result) {
  try {
    localStorage.setItem(RESULT_KEY, JSON.stringify(result))
  } catch {
    // ignore
  }
}

export function getLastResult() {
  try {
    const raw = localStorage.getItem(RESULT_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function clearLastResult() {
  try {
    localStorage.removeItem(RESULT_KEY)
  } catch {
    // ignore
  }
}

/**
 * Predictable demo payment simulation — no real gateway involved.
 * 'arrival' always yields a pending booking.
 * 'card'/'wallet' succeed unless the email contains 'fail' or 'decline',
 * which deterministically simulates a declined payment for testing retries.
 */
export function simulatePayment(method, { email } = {}) {
  if (method === 'arrival') return 'pending'
  const declined = /fail|decline/i.test(email ?? '')
  return declined ? 'failed' : 'success'
}

export function buildBooking({ trip, traveler, travelDate, travelers, paymentMethod, total }) {
  const status = paymentMethod === 'arrival' ? 'pending' : 'confirmed'
  return {
    reference: generateReference(),
    tripId: trip.id,
    tripName: trip.title,
    tripNameAr: trip.titleAr,
    destination: trip.location,
    travelerName: traveler.name,
    phone: traveler.phone,
    email: traveler.email,
    country: traveler.country,
    travelDate,
    travelers,
    pricePerPerson: trip.price,
    total,
    paymentMethod,
    status,
    createdAt: new Date().toISOString(),
  }
}
