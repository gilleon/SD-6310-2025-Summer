export function validateTrip(trip) {
  if (!trip.name || !trip.destination || !trip.start_date || !trip.end_date) {
    throw new Error(
      "Missing required fields (name, destination, start_date, end_date)."
    );
  }
}