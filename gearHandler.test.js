import { describe, it, expect, beforeEach, jest } from "@jest/globals";
import {
  Gear,
  GearBooking,
  GearUser,
  GearConnector,
  GearGateway,
  BookingGateway,
  UserGateway,
  GearService,
  BookingService,
  UserService,
  ValidationError,
  BusinessRuleError,
  NotFoundError
} from "./gear/gearHandler.js";

const createMockDb = () => ({
  one: jest.fn(),
  oneOrNone: jest.fn(),
  any: jest.fn(),
  none: jest.fn()
});

describe("Gear Domain Entity", () => {
  describe("when creating a gear instance", () => {
    it("should create gear with all required properties", () => {
      const gearData = {
        ownerId: 1,
        title: "Mountain Bike",
        description: "High-quality mountain bike",
        pricePerDay: 50,
        city: "Denver",
        state: "CO",
        zip: "80202"
      };

      const gear = Gear.create(gearData);

      expect(gear.ownerId).toBe(1);
      expect(gear.title).toBe("Mountain Bike");
      expect(gear.pricePerDay).toBe(50);
    });

    it("should accept optional id parameter", () => {
      const gear = Gear.create({ 
        ownerId: 1, 
        title: "Tent", 
        description: "Camping tent",
        pricePerDay: 25,
        city: "Boulder",
        state: "CO",
        zip: "80301",
        id: 42 
      });

      expect(gear.id).toBe(42);
    });
  });

  describe("when validating gear data", () => {
    it("should pass validation with complete valid data", () => {
      const gear = Gear.create({
        ownerId: 1,
        title: "Kayak",
        description: "Single-person kayak",
        pricePerDay: 30,
        city: "Austin",
        state: "TX",
        zip: "78701"
      });

      const validation = gear.validate();

      expect(validation.isValid).toBe(true);
      expect(validation.errors).toHaveLength(0);
    });

    it("should fail validation when required fields are missing", () => {
      const gear = Gear.create({
        ownerId: null,
        title: "",
        description: null,
        pricePerDay: null,
        city: "",
        state: "",
        zip: ""
      });

      const validation = gear.validate();

      expect(validation.isValid).toBe(false);
      expect(validation.errors).toContain('Owner ID is required');
      expect(validation.errors).toContain('Title is required');
      expect(validation.errors).toContain('Description is required');
      expect(validation.errors).toContain('Price per day is required');
      expect(validation.errors).toContain('City is required');
      expect(validation.errors).toContain('State is required');
      expect(validation.errors).toContain('ZIP code is required');
    });

    it("should fail validation when price is not a number", () => {
      const gear = Gear.create({
        ownerId: 1,
        title: "Bike",
        description: "Mountain bike",
        pricePerDay: "not-a-number",
        city: "Denver",
        state: "CO",
        zip: "80202"
      });

      const validation = gear.validate();

      expect(validation.isValid).toBe(false);
      expect(validation.errors).toContain('Price per day must be a number');
    });
  });

  describe("when sanitizing gear data", () => {
    it("should trim whitespace from string fields", () => {
      const gear = Gear.create({
        ownerId: 1,
        title: "  Mountain Bike  ",
        description: "  High-quality bike  ",
        pricePerDay: "50.00",
        city: "  Denver  ",
        state: "  CO  ",
        zip: "  80202  "
      });

      const sanitized = gear.sanitize();

      expect(sanitized.title).toBe("Mountain Bike");
      expect(sanitized.description).toBe("High-quality bike");
      expect(sanitized.city).toBe("Denver");
      expect(sanitized.state).toBe("CO");
      expect(sanitized.zip).toBe("80202");
      expect(sanitized.pricePerDay).toBe(50);
    });

    it("should preserve original object immutability", () => {
      const gear = Gear.create({
        ownerId: 1,
        title: "  Tent  ",
        description: "  Camping tent  ",
        pricePerDay: "25",
        city: "  Boulder  ",
        state: "  CO  ",
        zip: "  80301  "
      });

      const sanitized = gear.sanitize();

      expect(gear.title).toBe("  Tent  ");
      expect(sanitized.title).toBe("Tent");
      expect(gear).not.toBe(sanitized);
    });
  });
});

describe("GearBooking Domain Entity", () => {
  describe("when creating a booking", () => {
    it("should create booking with pending status by default", () => {
      const booking = GearBooking.create({
        gearId: 1,
        renterId: 2,
        startDate: "2025-08-01",
        endDate: "2025-08-05"
      });

      expect(booking.status).toBe("pending");
    });

    it("should allow custom status", () => {
      const booking = GearBooking.create({
        gearId: 1,
        renterId: 2,
        startDate: "2025-08-01",
        endDate: "2025-08-05",
        status: "confirmed"
      });

      expect(booking.status).toBe("confirmed");
    });
  });

  describe("when validating booking data", () => {
    it("should pass validation with complete data", () => {
      const booking = GearBooking.create({
        gearId: 1,
        renterId: 2,
        startDate: "2025-08-01",
        endDate: "2025-08-05"
      });

      const validation = booking.validate();

      expect(validation.isValid).toBe(true);
      expect(validation.errors).toHaveLength(0);
    });

    it("should fail validation when required fields are missing", () => {
      const booking = GearBooking.create({
        gearId: null,
        renterId: null,
        startDate: null,
        endDate: null
      });

      const validation = booking.validate();

      expect(validation.isValid).toBe(false);
      expect(validation.errors).toContain('Gear ID is required');
      expect(validation.errors).toContain('Renter ID is required');
      expect(validation.errors).toContain('Start date is required');
      expect(validation.errors).toContain('End date is required');
    });
  });
});

describe("GearUser Domain Entity", () => {
  describe("when creating a user", () => {
    it("should create user with required properties", () => {
      const user = GearUser.create({
        name: "John Doe",
        email: "john@example.com"
      });

      expect(user.name).toBe("John Doe");
      expect(user.email).toBe("john@example.com");
    });
  });

  describe("when validating user data", () => {
    it("should pass validation with complete data", () => {
      const user = GearUser.create({
        name: "Jane Smith",
        email: "jane@example.com"
      });

      const validation = user.validate();

      expect(validation.isValid).toBe(true);
      expect(validation.errors).toHaveLength(0);
    });

    it("should fail validation when required fields are missing", () => {
      const user = GearUser.create({
        name: "",
        email: ""
      });

      const validation = user.validate();

      expect(validation.isValid).toBe(false);
      expect(validation.errors).toContain('Name is required');
      expect(validation.errors).toContain('Email is required');
    });
  });

  describe("when sanitizing user data", () => {
    it("should trim whitespace from fields", () => {
      const user = GearUser.create({
        name: "  John Doe  ",
        email: "  john@example.com  "
      });

      const sanitized = user.sanitize();

      expect(sanitized.name).toBe("John Doe");
      expect(sanitized.email).toBe("john@example.com");
    });
  });
});

describe("GearConnector Database Layer", () => {
  let mockDb;
  let connector;

  beforeEach(() => {
    mockDb = createMockDb();
    connector = new GearConnector(mockDb);
  });

  describe("when inserting gear", () => {
    it("should execute insert query with correct parameters", async () => {
      const gearData = {
        ownerId: 1,
        title: "Bike",
        description: "Mountain bike",
        pricePerDay: 50,
        city: "Denver",
        state: "CO",
        zip: "80202"
      };
      const expectedResult = { id: 1, ...gearData };
      mockDb.one.mockResolvedValue(expectedResult);

      const result = await connector.insertGear(gearData);

      expect(mockDb.one).toHaveBeenCalledWith(
        expect.stringContaining("INSERT INTO gear"),
        [gearData.ownerId, gearData.title, gearData.description, 
         gearData.pricePerDay, gearData.city, gearData.state, gearData.zip]
      );
      expect(result).toEqual(expectedResult);
    });

    it("should throw meaningful error when database insertion fails", async () => {
      const gearData = { ownerId: 1, title: "Bike" };
      mockDb.one.mockRejectedValue(new Error("Database connection failed"));

      await expect(connector.insertGear(gearData))
        .rejects
        .toThrow("Database insertion failed: Database connection failed");
    });
  });

  describe("when finding gear by id", () => {
    it("should execute select query with correct id", async () => {
      const expectedGear = { id: 1, title: "Bike" };
      mockDb.oneOrNone.mockResolvedValue(expectedGear);

      const result = await connector.findGearById(1);

      expect(mockDb.oneOrNone).toHaveBeenCalledWith(
        "SELECT * FROM gear WHERE id = $1", 
        [1]
      );
      expect(result).toEqual(expectedGear);
    });

    it("should return null when gear not found", async () => {
      mockDb.oneOrNone.mockResolvedValue(null);

      const result = await connector.findGearById(999);

      expect(result).toBeNull();
    });
  });

  describe("when updating gear partially", () => {
    it("should execute update query with COALESCE for partial updates", async () => {
      const updates = { title: "New Title", pricePerDay: 75 };
      mockDb.none.mockResolvedValue();

      await connector.updateGearPartial(1, updates);

      expect(mockDb.none).toHaveBeenCalledWith(
        expect.stringContaining("COALESCE"),
        ["New Title", undefined, 75, 1]
      );
    });
  });
});

describe("GearGateway Data Mapping Layer", () => {
  let mockConnector;
  let gateway;

  beforeEach(() => {
    mockConnector = {
      insertGear: jest.fn(),
      findGearById: jest.fn(),
      findAllGear: jest.fn(),
      deleteGear: jest.fn(),
      updateGearPartial: jest.fn(),
      updateGearComplete: jest.fn()
    };
    gateway = new GearGateway(mockConnector);
  });

  describe("when mapping database row to domain object", () => {
    it("should correctly map snake_case fields to camelCase", () => {
      const dbRow = {
        id: 1,
        owner_id: 2,
        title: "Bike",
        description: "Mountain bike",
        price_per_day: 50,
        city: "Denver",
        state: "CO",
        zip: "80202"
      };

      const domainObject = gateway.toDomainObject(dbRow);

      expect(domainObject.ownerId).toBe(2);
      expect(domainObject.pricePerDay).toBe(50);
      expect(domainObject.title).toBe("Bike");
    });

    it("should return null for null input", () => {
      const result = gateway.toDomainObject(null);
      expect(result).toBeNull();
    });
  });

  describe("when mapping domain object to database format", () => {
    it("should correctly map camelCase fields to snake_case format", () => {
      const gear = Gear.create({
        ownerId: 2,
        title: "Bike",
        description: "Mountain bike",
        pricePerDay: 50,
        city: "Denver",
        state: "CO",
        zip: "80202"
      });

      const dbFormat = gateway.toDbFormat(gear);

      expect(dbFormat.ownerId).toBe(2);
      expect(dbFormat.pricePerDay).toBe(50);
      expect(dbFormat).not.toHaveProperty('owner_id');
    });
  });

  describe("when saving gear", () => {
    it("should convert to database format and return domain object", async () => {
      const gear = Gear.create({
        ownerId: 1,
        title: "Bike",
        description: "Mountain bike",
        pricePerDay: 50,
        city: "Denver",
        state: "CO",
        zip: "80202"
      });

      const dbResult = {
        id: 1,
        owner_id: 1,
        title: "Bike",
        description: "Mountain bike",
        price_per_day: 50,
        city: "Denver",
        state: "CO",
        zip: "80202"
      };

      mockConnector.insertGear.mockResolvedValue(dbResult);

      const result = await gateway.save(gear);

      expect(mockConnector.insertGear).toHaveBeenCalledWith({
        ownerId: 1,
        title: "Bike",
        description: "Mountain bike",
        pricePerDay: 50,
        city: "Denver",
        state: "CO",
        zip: "80202"
      });
      expect(result).toBeInstanceOf(Gear);
      expect(result.id).toBe(1);
    });
  });
});

describe("GearService Business Logic Layer", () => {
  let mockGateway;
  let service;

  beforeEach(() => {
    mockGateway = {
      save: jest.fn(),
      findById: jest.fn(),
      findAll: jest.fn(),
      delete: jest.fn(),
      updatePartial: jest.fn(),
      updateComplete: jest.fn()
    };
    service = new GearService(mockGateway);
  });

  describe("when creating gear", () => {
    it("should validate, sanitize and apply business rules before saving", async () => {
      const gearData = {
        ownerId: 1,
        title: "  Bike  ",
        description: "  Mountain bike  ",
        pricePerDay: 50,
        city: "  Denver  ",
        state: "  CO  ",
        zip: "  80202  "
      };

      const expectedSavedGear = Gear.create({ ...gearData, id: 1 });
      mockGateway.save.mockResolvedValue(expectedSavedGear);

      const result = await service.createGear(gearData);

      expect(mockGateway.save).toHaveBeenCalledWith(
        expect.objectContaining({
          title: "Bike",
          description: "Mountain bike",
          city: "Denver",
          state: "CO",
          zip: "80202"
        })
      );
      expect(result).toEqual(expectedSavedGear);
    });

    it("should throw ValidationError for invalid data", async () => {
      const invalidGearData = {
        ownerId: null,
        title: "",
        description: "",
        pricePerDay: null,
        city: "",
        state: "",
        zip: ""
      };

      await expect(service.createGear(invalidGearData))
        .rejects
        .toThrow(ValidationError);

      expect(mockGateway.save).not.toHaveBeenCalled();
    });

    it("should throw BusinessRuleError for negative price", async () => {
      const gearData = {
        ownerId: 1,
        title: "Bike",
        description: "Mountain bike",
        pricePerDay: -10,
        city: "Denver",
        state: "CO",
        zip: "80202"
      };

      await expect(service.createGear(gearData))
        .rejects
        .toThrow(BusinessRuleError);

      expect(mockGateway.save).not.toHaveBeenCalled();
    });

    it("should throw BusinessRuleError for price exceeding maximum", async () => {
      const gearData = {
        ownerId: 1,
        title: "Luxury Yacht",
        description: "Very expensive yacht",
        pricePerDay: 10001,
        city: "Miami",
        state: "FL",
        zip: "33101"
      };

      await expect(service.createGear(gearData))
        .rejects
        .toThrow(BusinessRuleError);
    });
  });

  describe("when getting gear by id", () => {
    it("should delegate to gateway for valid id", async () => {
      const expectedGear = Gear.create({ id: 1, ownerId: 1, title: "Bike", description: "desc", pricePerDay: 50, city: "Denver", state: "CO", zip: "80202" });
      mockGateway.findById.mockResolvedValue(expectedGear);

      const result = await service.getGearById(1);

      expect(mockGateway.findById).toHaveBeenCalledWith(1);
      expect(result).toEqual(expectedGear);
    });

    it("should throw ValidationError for missing id", async () => {
      await expect(service.getGearById(null))
        .rejects
        .toThrow(ValidationError);

      expect(mockGateway.findById).not.toHaveBeenCalled();
    });
  });

  describe("when updating gear partially", () => {
    it("should validate numeric price before updating", async () => {
      const updates = { pricePerDay: "not-a-number" };

      await expect(service.updateGearPartial(1, updates))
        .rejects
        .toThrow(ValidationError);

      expect(mockGateway.updatePartial).not.toHaveBeenCalled();
    });

    it("should successfully update with valid data", async () => {
      const updates = { title: "New Title", pricePerDay: 75 };
      mockGateway.updatePartial.mockResolvedValue();

      await service.updateGearPartial(1, updates);

      expect(mockGateway.updatePartial).toHaveBeenCalledWith(1, updates);
    });
  });
});

describe("BookingService Business Logic Layer", () => {
  let mockGateway;
  let service;

  beforeEach(() => {
    mockGateway = {
      saveBooking: jest.fn(),
      findAllBookings: jest.fn(),
      findBookingsByGearId: jest.fn(),
      deleteBooking: jest.fn(),
      updateBookingPartial: jest.fn(),
      updateBookingComplete: jest.fn()
    };
    service = new BookingService(mockGateway);
  });

  describe("when creating booking", () => {
    it("should set default status to pending and validate before saving", async () => {
      const bookingData = {
        gearId: 1,
        renterId: 2,
        startDate: "2025-08-01",
        endDate: "2025-08-05"
      };

      mockGateway.saveBooking.mockResolvedValue();

      await service.createBooking(bookingData);

      expect(mockGateway.saveBooking).toHaveBeenCalledWith(
        expect.objectContaining({
          status: "pending"
        })
      );
    });

    it("should throw ValidationError for missing required fields", async () => {
      const invalidBookingData = {
        gearId: null,
        renterId: null,
        startDate: null,
        endDate: null
      };

      await expect(service.createBooking(invalidBookingData))
        .rejects
        .toThrow(ValidationError);
    });
  });
});

describe("UserService Business Logic Layer", () => {
  let mockGateway;
  let service;

  beforeEach(() => {
    mockGateway = {
      saveUser: jest.fn(),
      findAllUsers: jest.fn(),
      findUserById: jest.fn(),
      deleteUser: jest.fn(),
      updateUserPartial: jest.fn(),
      updateUserComplete: jest.fn()
    };
    service = new UserService(mockGateway);
  });

  describe("when creating user", () => {
    it("should validate and sanitize before saving", async () => {
      const userData = {
        name: "  John Doe  ",
        email: "  john@example.com  "
      };

      const expectedSavedUser = { id: 1, name: "John Doe", email: "john@example.com" };
      mockGateway.saveUser.mockResolvedValue(expectedSavedUser);

      const result = await service.createUser(userData);

      expect(mockGateway.saveUser).toHaveBeenCalledWith(
        expect.objectContaining({
          name: "John Doe",
          email: "john@example.com"
        })
      );
      expect(result).toEqual(expectedSavedUser);
    });

    it("should throw ValidationError for invalid user data", async () => {
      const invalidUserData = { name: "", email: "" };

      await expect(service.createUser(invalidUserData))
        .rejects
        .toThrow(ValidationError);
    });
  });
});

describe("Error Handling", () => {
  describe("ValidationError", () => {
    it("should contain error list and 400 status code", () => {
      const errors = ["Name is required", "Email is required"];
      const error = new ValidationError(errors);

      expect(error.errors).toEqual(errors);
      expect(error.statusCode).toBe(400);
      expect(error.name).toBe("ValidationError");
    });
  });

  describe("BusinessRuleError", () => {
    it("should contain message and 422 status code", () => {
      const error = new BusinessRuleError("Price cannot be negative");

      expect(error.message).toBe("Price cannot be negative");
      expect(error.statusCode).toBe(422);
      expect(error.name).toBe("BusinessRuleError");
    });
  });

  describe("NotFoundError", () => {
    it("should have default message and 404 status code", () => {
      const error = new NotFoundError();

      expect(error.message).toBe("Resource not found");
      expect(error.statusCode).toBe(404);
      expect(error.name).toBe("NotFoundError");
    });

    it("should accept custom message", () => {
      const error = new NotFoundError("Gear not found");

      expect(error.message).toBe("Gear not found");
    });
  });
});

describe("Integration: Service to Gateway to Connector", () => {
  let mockDb;
  let connector;
  let gateway;
  let service;

  beforeEach(() => {
    mockDb = createMockDb();
    connector = new GearConnector(mockDb);
    gateway = new GearGateway(connector);
    service = new GearService(gateway);
  });

  it("should successfully create gear through all layers", async () => {
    const gearData = {
      ownerId: 1,
      title: "Mountain Bike",
      description: "High-quality mountain bike",
      pricePerDay: 50,
      city: "Denver",
      state: "CO",
      zip: "80202"
    };

    const dbResult = {
      id: 1,
      owner_id: 1,
      title: "Mountain Bike",
      description: "High-quality mountain bike",
      price_per_day: 50,
      city: "Denver",
      state: "CO",
      zip: "80202"
    };

    mockDb.one.mockResolvedValue(dbResult);

    const result = await service.createGear(gearData);

    expect(mockDb.one).toHaveBeenCalledWith(
      expect.stringContaining("INSERT INTO gear"),
      expect.arrayContaining([1, "Mountain Bike", "High-quality mountain bike", 50, "Denver", "CO", "80202"])
    );
    expect(result).toBeInstanceOf(Gear);
    expect(result.id).toBe(1);
    expect(result.ownerId).toBe(1);
    expect(result.pricePerDay).toBe(50);
  });

  it("should handle validation errors before reaching database", async () => {
    const invalidGearData = {
      ownerId: null,
      title: "",
      description: "",
      pricePerDay: -10,
      city: "",
      state: "",
      zip: ""
    };

    await expect(service.createGear(invalidGearData))
      .rejects
      .toThrow(ValidationError);

    expect(mockDb.one).not.toHaveBeenCalled();
  });
});