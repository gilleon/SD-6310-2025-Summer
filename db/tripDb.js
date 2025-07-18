const tripDb = (db) => ({
  insertTrip: async (trip) => {
    const query = `
      INSERT INTO trips (name, destination, start_date, end_date)
      VALUES ($1, $2, $3, $4)
      RETURNING *;
    `;
    return db.one(query, [
      trip.name,
      trip.destination,
      trip.start_date,
      trip.end_date,
    ]);
  },

  getAllTrips: async () => db.any("SELECT * FROM trips"),

  updateTrip: async (id, trip) => {
    const query = `
      UPDATE trips
      SET name = $1, destination = $2, start_date = $3, end_date = $4
      WHERE id = $5
      RETURNING *;
    `;
    return db.oneOrNone(query, [
      trip.name,
      trip.destination,
      trip.start_date,
      trip.end_date,
      id,
    ]);
  },

  deleteTrip: async (id) =>
    db.oneOrNone("DELETE FROM trips WHERE id = $1 RETURNING *", [id]),

  getActivities: async (tripId) =>
    db.any("SELECT * FROM activities WHERE tripId = $1", [tripId]),
});

export default tripDb;