export const toTrip = (row) => ({
  id: row.id,
  name: row.name,
  destination: row.destination,
  startDate: row.start_date,
  endDate: row.end_date,
});
export const toActivity = (row) => ({
  id: row.id,
  tripId: row.tripid,
  name: row.name,
  date: row.date,
});