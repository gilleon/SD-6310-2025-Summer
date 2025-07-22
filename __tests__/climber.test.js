import { handleClimberCreationError, handleClimberUpdateError, validateClimberFields, validateClimberUpdateFields } from "../climbing/climbingHelpers.js";
import { ERROR_TYPES, RESPONSE_CODES } from "../utils/constants.js";

describe("validateClimberFields Climber Creation Validation Function", () => {

    it("Will throw MISSING_INPUT error if climber_name is missing", () => {
        try {
            validateClimberFields(null, "email@example.com", "beginner");
        } catch (err) {
            expect(err.message).toBe("Missing required field: climber_name");
            expect(err.type).toBe(ERROR_TYPES.MISSING_INPUT);
        }
    });

    it("Will throw MISSING_INPUT error if email is missing", () => {
        try {
            validateClimberFields("Alex", "", "intermediate");
        } catch (err) {
            expect(err.message).toBe("Missing required field: email");
            expect(err.type).toBe(ERROR_TYPES.MISSING_INPUT);
        }
    });

    it("Will throw MISSING_INPUT error if experience_level is missing", () => {
        try {
            validateClimberFields("Alex", "email@example.com", undefined);
        } catch (err) {
            expect(err.message).toBe("Missing required field: experience_level");
            expect(err.type).toBe(ERROR_TYPES.MISSING_INPUT);
        }
    });

    it("Will throw INVALID_INPUT error if experience_level is invalid", () => {
        try {
            validateClimberFields("Alex", "email@example.com", "expert");
        } catch (err) {
            expect(err.message).toMatch(/Invalid experience_level/);
            expect(err.type).toBe(ERROR_TYPES.INVALID_INPUT);
        }
    });

    it("Will not throw if all fields are valid", () => {
        expect(() => {
            validateClimberFields("Alex", "email@example.com", "advanced");
        }).not.toThrow();
    });
});

describe("handleClimberCreationError Climber Creation Error Handling Function", () => {
    it("Will return INTERNAL_ERROR status by default", () => {
        const errorData = handleClimberCreationError({});
        expect(errorData.status).toBe(RESPONSE_CODES.INTERNAL_SERVER_ERROR);
    });
    it("Will return BAD_REQUEST status with missing input", () => {
        const errorData = handleClimberCreationError({
            type: ERROR_TYPES.MISSING_INPUT
        });
        expect(errorData.status).toBe(RESPONSE_CODES.BAD_REQUEST);
    });
    it("Will return BAD_REQUEST status with invalid input", () => {
        const errorData = handleClimberCreationError({
            type: ERROR_TYPES.INVALID_INPUT
        });
        expect(errorData.status).toBe(RESPONSE_CODES.BAD_REQUEST);
    });
    it("Will return CONFLICT status with datbase violation code", () => {
        const errorData = handleClimberCreationError({
            code: "23505"
        });
        expect(errorData.status).toBe(RESPONSE_CODES.CONFLICT);
    });
});

describe("validateClimberUpdateFields", () => {

  test("throws INVALID_ID if id is missing or not a number", () => {
    try {
      validateClimberUpdateFields(undefined, "Alex", "email@example.com", "beginner");
    } catch (err) {
      expect(err.message).toBe("Invalid or missing climber ID");
      expect(err.type).toBe(ERROR_TYPES.INVALID_ID);
    }

    try {
      validateClimberUpdateFields("abc", "Alex", "email@example.com", "beginner");
    } catch (err) {
      expect(err.message).toBe("Invalid or missing climber ID");
      expect(err.type).toBe(ERROR_TYPES.INVALID_ID);
    }
  });

  test("throws MISSING_INPUT if climber_name is missing", () => {
    try {
      validateClimberUpdateFields(1, "", "email@example.com", "beginner");
    } catch (err) {
      expect(err.message).toBe("Missing required field: climber_name");
      expect(err.type).toBe(ERROR_TYPES.MISSING_INPUT);
    }
  });

  test("throws MISSING_INPUT if email is missing", () => {
    try {
      validateClimberUpdateFields(1, "Alex", null, "beginner");
    } catch (err) {
      expect(err.message).toBe("Missing required field: email");
      expect(err.type).toBe(ERROR_TYPES.MISSING_INPUT);
    }
  });

  test("throws MISSING_INPUT if experience_level is missing", () => {
    try {
      validateClimberUpdateFields(1, "Alex", "email@example.com", "");
    } catch (err) {
      expect(err.message).toBe("Missing required field: experience_level");
      expect(err.type).toBe(ERROR_TYPES.MISSING_INPUT);
    }
  });

  test("throws INVALID_INPUT for invalid experience_level", () => {
    try {
      validateClimberUpdateFields(1, "Alex", "email@example.com", "expert");
    } catch (err) {
      expect(err.message).toMatch(/Invalid experience_level/);
      expect(err.type).toBe(ERROR_TYPES.INVALID_INPUT);
    }
  });

  test("does not throw if all fields are valid", () => {
    expect(() => {
      validateClimberUpdateFields(1, "Alex", "email@example.com", "intermediate");
    }).not.toThrow();
  });

});


describe("handleClimberUpdateError Climber Update Error Handling Function", () => {

  it("Will return INTERNAL_ERROR status by default", () => {
    const errorData = handleClimberUpdateError({});
    expect(errorData.status).toBe(RESPONSE_CODES.INTERNAL_SERVER_ERROR);
  });

  it("Will return BAD_REQUEST status with invalid ID", () => {
    const errorData = handleClimberUpdateError({
      type: ERROR_TYPES.INVALID_ID
    });
    expect(errorData.status).toBe(RESPONSE_CODES.BAD_REQUEST);
  });

  it("Will return BAD_REQUEST status with missing input", () => {
    const errorData = handleClimberUpdateError({
      type: ERROR_TYPES.MISSING_INPUT
    });
    expect(errorData.status).toBe(RESPONSE_CODES.BAD_REQUEST);
  });

  it("Will return BAD_REQUEST status with invalid input", () => {
    const errorData = handleClimberUpdateError({
      type: ERROR_TYPES.INVALID_INPUT
    });
    expect(errorData.status).toBe(RESPONSE_CODES.BAD_REQUEST);
  });

  it("Will return CONFLICT status for database unique violation", () => {
    const errorData = handleClimberUpdateError({
      code: "23505"
    });
    expect(errorData.status).toBe(RESPONSE_CODES.CONFLICT);
  });

  it("Will return NOT_FOUND status for 'No data returned' message", () => {
    const errorData = handleClimberUpdateError({
      message: "No data returned from the query"
    });
    expect(errorData.status).toBe(RESPONSE_CODES.NOT_FOUND);
  });

});