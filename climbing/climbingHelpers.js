import { ERROR_TYPES, RESPONSE_CODES } from "../utils/constants.js";

export function validateClimberFields(climber_name, email, experience_level) {
    // Input validation
    if (!climber_name) {
      const caughtError = new Error("Missing required field: climber_name");
      caughtError.type = ERROR_TYPES.MISSING_INPUT;
      throw caughtError;
    }
    
    if (!email) {
      const caughtError = new Error("Missing required field: email");
      caughtError.type = ERROR_TYPES.MISSING_INPUT;
      throw caughtError;
    }
    
    if (!experience_level) {
      const caughtError = new Error("Missing required field: experience_level");
      caughtError.type = ERROR_TYPES.MISSING_INPUT;
      throw caughtError;
    }
    
    // Experience_level validation
    const validLevels = ['beginner', 'intermediate', 'advanced'];
    if (!validLevels.includes(experience_level)) {
      const caughtError = new Error(`Invalid experience_level. Must be one of: ${validLevels.join(', ')}`);
      caughtError.type = "INVALID_INPUT";
      throw caughtError;
    }
}

export async function createNewClimberRecord(db, params) {
  const newRecord = await db.one('INSERT INTO climbers (climber_name, email, experience_level, home_crag) VALUES ($1, $2, $3, $4) RETURNING *', params);
  return newRecord
}

export function handleClimberCreationError(error) {
  const errorData = {
    message: "An unexpected error occurred while creating the climber",
    status: RESPONSE_CODES.INTERNAL_SERVER_ERROR
  }
  const validationTypes = [ERROR_TYPES.MISSING_INPUT, ERROR_TYPES.INVALID_INPUT];
  if (validationTypes.includes(error.type)) {
    errorData.message = error.message;
    errorData.status = RESPONSE_CODES.BAD_REQUEST;
  } else if (error.code === '23505') { // Postgres unique violation code
    errorData.message = "A climber with this email already exists";
    errorData.status = RESPONSE_CODES.CONFLICT;
  }
  return errorData;
}

export const isNotANumber = (id) => !id || isNaN(id);

export function validateClimberUpdateFields(id, climber_name, email, experience_level) {
  
    if (isNotANumber(id)) {
      const caughtError = new Error("Invalid or missing climber ID");
      caughtError.type = ERROR_TYPES.INVALID_ID;
      throw caughtError;
    }
    
    // All fields required for PUT
    if (!climber_name) {
      const caughtError = new Error("Missing required field: climber_name");
      caughtError.type = ERROR_TYPES.MISSING_INPUT;
      throw caughtError;
    }
    
    if (!email) {
      const caughtError = new Error("Missing required field: email");
      caughtError.type = ERROR_TYPES.MISSING_INPUT;
      throw caughtError;
    }
    
    if (!experience_level) {
      const caughtError = new Error("Missing required field: experience_level");
      caughtError.type = ERROR_TYPES.MISSING_INPUT;
      throw caughtError;
    }
    
    // Validate experience_level
    const validLevels = ['beginner', 'intermediate', 'advanced'];
    if (!validLevels.includes(experience_level)) {
      const caughtError = new Error(`Invalid experience_level. Must be one of: ${validLevels.join(', ')}`);
      caughtError.type = ERROR_TYPES.INVALID_INPUT;
      throw caughtError;
    }
}

export function handleClimberUpdateError(error) {
  const errorData = {
    message: "An unexpected error occurred while updating the climber",
    status: RESPONSE_CODES.INTERNAL_SERVER_ERROR 
  }
  const validationTypes = [ERROR_TYPES.INVALID_ID, ERROR_TYPES.MISSING_INPUT, ERROR_TYPES.INVALID_INPUT];
  if (validationTypes.includes(error.type)) {
    errorData.message = error.message;
    errorData.status = RESPONSE_CODES.BAD_REQUEST;
  } else if (error.code === '23505') {
    errorData.message = "A climber with this email already exists";
    errorData.status = RESPONSE_CODES.CONFLICT;
  } else if (error.message && error.message.includes('No data returned')) {
    errorData.message = "Climber not found";
    errorData.status = RESPONSE_CODES.NOT_FOUND;
  }
  
  return errorData;
}

export async function updateClimberRecord(db, params) {
  const updatedClimber = await db.one(
    'UPDATE climbers SET climber_name = $1, email = $2, experience_level = $3, home_crag = $4 WHERE id = $5 RETURNING *',
    params
  );
  return updatedClimber;
}