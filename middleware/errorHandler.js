export function errorHandler(err, req, res, next) { // eslint-disable-line no-unused-vars
  console.error("Error:", err);

  if (err.code === "23503") {
    const constraint = err.constraint;
    let message = "Foreign key constraint violation";

    if (constraint === "appointments_appointment_pet_id_fkey") {
      message = "Pet doesn't exist";
    } else if (constraint === "appointments_appointment_vet_id_fkey") {
      message = "Vet doesn't exist";
    }

    return res.status(400).json({
      error: "BadInputException",
      message: message,
    });
  }

  if (
    err.type === "MISSING_INPUT" ||
    err.type === "BAD_INPUT" ||
    err.type === "INVALID_INPUT"
  ) {
    return res.status(400).json({
      error: err.type,
      message: err.message,
    });
  }

  if (err.message === "Appointment not found") {
    return res.status(404).json({
      error: "BadInputException",
      message: "Appointment doesn't exist",
    });
  }

  res.status(500).json({
    error: "Internal server error",
    message: "Unexpected Error :'(",
  });
}
