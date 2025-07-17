export function validateAppointment(req, res, next) {
  const { petId, appointmentDate, description } = req.body;
  
  if (!petId || !appointmentDate || !description) {
    return res.status(400).json({ 
      error: "MissingInputException", 
      message: "At least petId, appointmentDate, and description should be provided" 
    });
  }
  
  next();
}

export function validateAppointmentId(req, res, next) {
  const { id } = req.params;
  
  if (!id) {
    return res.status(400).json({ 
      error: "MissingInputException", 
      message: "Id is required" 
    });
  }
  
  if (isNaN(id)) {
    return res.status(400).json({ 
      error: "BadInputException", 
      message: "Id should be a number" 
    });
  }
  
  next();
}

export function validateAppointmentUpdate(req, res, next) {
  const { petId, appointmentDate, description } = req.body;
  
  if (!petId || !appointmentDate || !description) {
    return res.status(400).json({ 
      error: "MissingInputException", 
      message: "petId, appointmentDate, and description should be provided" 
    });
  }
  
  next();
} 