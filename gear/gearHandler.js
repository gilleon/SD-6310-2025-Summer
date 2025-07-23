class Gear {
  constructor({ ownerId, title, description, pricePerDay, city, state, zip, id = null }) {
    this.id = id;
    this.ownerId = ownerId;
    this.title = title;
    this.description = description;
    this.pricePerDay = pricePerDay;
    this.city = city;
    this.state = state;
    this.zip = zip;
  }

  static create(gearData) {
    return new Gear(gearData);
  }

  validate() {
    const errors = [];
    
    if (!this.ownerId) errors.push('Owner ID is required');
    if (!this.title?.trim()) errors.push('Title is required');
    if (!this.description?.trim()) errors.push('Description is required');
    if (!this.pricePerDay) errors.push('Price per day is required');
    if (!this.city?.trim()) errors.push('City is required');
    if (!this.state?.trim()) errors.push('State is required');
    if (!this.zip?.trim()) errors.push('ZIP code is required');
    
    if (this.pricePerDay && isNaN(this.pricePerDay)) {
      errors.push('Price per day must be a number');
    }
    
    return {
      isValid: errors.length === 0,
      errors
    };
  }

  sanitize() {
    return new Gear({
      ownerId: this.ownerId,
      title: this.title?.trim(),
      description: this.description?.trim(),
      pricePerDay: parseFloat(this.pricePerDay),
      city: this.city?.trim(),
      state: this.state?.trim(),
      zip: this.zip?.trim(),
      id: this.id
    });
  }
}

class GearBooking {
  constructor({ gearId, renterId, startDate, endDate, status = 'pending', id = null }) {
    this.id = id;
    this.gearId = gearId;
    this.renterId = renterId;
    this.startDate = startDate;
    this.endDate = endDate;
    this.status = status;
  }

  static create(bookingData) {
    return new GearBooking(bookingData);
  }

  validate() {
    const errors = [];
    
    if (!this.gearId) errors.push('Gear ID is required');
    if (!this.renterId) errors.push('Renter ID is required');
    if (!this.startDate) errors.push('Start date is required');
    if (!this.endDate) errors.push('End date is required');
    
    return {
      isValid: errors.length === 0,
      errors
    };
  }
}

class GearUser {
  constructor({ name, email, id = null }) {
    this.id = id;
    this.name = name;
    this.email = email;
  }

  static create(userData) {
    return new GearUser(userData);
  }

  validate() {
    const errors = [];
    
    if (!this.name?.trim()) errors.push('Name is required');
    if (!this.email?.trim()) errors.push('Email is required');
    
    return {
      isValid: errors.length === 0,
      errors
    };
  }

  sanitize() {
    return new GearUser({
      name: this.name?.trim(),
      email: this.email?.trim(),
      id: this.id
    });
  }
}

class GearConnector {
  constructor(database) {
    this.db = database;
  }

  async insertGear(gearData) {
    const query = `
      INSERT INTO gear (owner_id, title, description, price_per_day, city, state, zip)
      VALUES ($1, $2, $3, $4, $5, $6, $7)
      RETURNING *;
    `;

    try {
      return await this.db.one(query, [
        gearData.ownerId,
        gearData.title,
        gearData.description,
        gearData.pricePerDay,
        gearData.city,
        gearData.state,
        gearData.zip
      ]);
    } catch (error) {
      throw new Error(`Database insertion failed: ${error.message}`);
    }
  }

  async findGearById(id) {
    try {
      return await this.db.oneOrNone("SELECT * FROM gear WHERE id = $1", [id]);
    } catch (error) {
      throw new Error(`Database query failed: ${error.message}`);
    }
  }

  async findAllGear() {
    try {
      return await this.db.any("SELECT * FROM gear");
    } catch (error) {
      throw new Error(`Database query failed: ${error.message}`);
    }
  }

  async deleteGear(id) {
    try {
      return await this.db.none("DELETE FROM gear WHERE id = $1", [id]);
    } catch (error) {
      throw new Error(`Database deletion failed: ${error.message}`);
    }
  }

  async updateGearPartial(id, updates) {
    const query = `
      UPDATE gear
      SET 
        title = COALESCE($1, title),
        description = COALESCE($2, description),
        price_per_day = COALESCE($3, price_per_day)
      WHERE id = $4
    `;

    try {
      return await this.db.none(query, [updates.title, updates.description, updates.pricePerDay, id]);
    } catch (error) {
      throw new Error(`Database update failed: ${error.message}`);
    }
  }

  async updateGearComplete(id, gearData) {
    const query = `
      UPDATE gear
      SET
        owner_id = $1,
        title = $2,
        description = $3,
        price_per_day = $4,
        city = $5,
        state = $6,
        zip = $7
      WHERE id = $8
    `;

    try {
      return await this.db.none(query, [
        gearData.ownerId,
        gearData.title,
        gearData.description,
        gearData.pricePerDay,
        gearData.city,
        gearData.state,
        gearData.zip,
        id
      ]);
    } catch (error) {
      throw new Error(`Database update failed: ${error.message}`);
    }
  }

  async insertBooking(bookingData) {
    const query = `
      INSERT INTO gearBookings (gear_id, renter_id, start_date, end_date, status)
      VALUES ($1, $2, $3, $4, $5)
    `;

    try {
      return await this.db.none(query, [
        bookingData.gearId,
        bookingData.renterId,
        bookingData.startDate,
        bookingData.endDate,
        bookingData.status
      ]);
    } catch (error) {
      throw new Error(`Database insertion failed: ${error.message}`);
    }
  }

  async findAllBookings() {
    try {
      return await this.db.any("SELECT * FROM gearBookings");
    } catch (error) {
      throw new Error(`Database query failed: ${error.message}`);
    }
  }

  async findBookingsByGearId(gearId) {
    try {
      return await this.db.any("SELECT * FROM gearBookings WHERE gear_id = $1", [gearId]);
    } catch (error) {
      throw new Error(`Database query failed: ${error.message}`);
    }
  }

  async deleteBooking(id) {
    try {
      return await this.db.none("DELETE FROM gearBookings WHERE id = $1", [id]);
    } catch (error) {
      throw new Error(`Database deletion failed: ${error.message}`);
    }
  }

  async updateBookingPartial(id, updates) {
    const query = `
      UPDATE gearBookings
      SET 
        renter_id = COALESCE($1, renter_id),
        start_date = COALESCE($2, start_date),
        end_date = COALESCE($3, end_date),
        status = COALESCE($4, status)
      WHERE id = $5
    `;

    try {
      return await this.db.none(query, [updates.renterId, updates.startDate, updates.endDate, updates.status, id]);
    } catch (error) {
      throw new Error(`Database update failed: ${error.message}`);
    }
  }

  async updateBookingComplete(id, bookingData) {
    const query = `
      UPDATE gearBookings
      SET
        gear_id = $1,
        renter_id = $2,
        start_date = $3,
        end_date = $4,
        status = $5
      WHERE id = $6
    `;

    try {
      return await this.db.none(query, [
        bookingData.gearId,
        bookingData.renterId,
        bookingData.startDate,
        bookingData.endDate,
        bookingData.status,
        id
      ]);
    } catch (error) {
      throw new Error(`Database update failed: ${error.message}`);
    }
  }

  async insertUser(userData) {
    const query = `
      INSERT INTO gearUsers (name, email)
      VALUES ($1, $2)
      RETURNING *;
    `;

    try {
      return await this.db.one(query, [userData.name, userData.email]);
    } catch (error) {
      throw new Error(`Database insertion failed: ${error.message}`);
    }
  }

  async findAllUsers() {
    try {
      return await this.db.any("SELECT * FROM gearUsers");
    } catch (error) {
      throw new Error(`Database query failed: ${error.message}`);
    }
  }

  async findUserById(id) {
    try {
      return await this.db.oneOrNone("SELECT * FROM gearUsers WHERE id = $1", [id]);
    } catch (error) {
      throw new Error(`Database query failed: ${error.message}`);
    }
  }

  async deleteUser(id) {
    try {
      return await this.db.none("DELETE FROM gearUsers WHERE id = $1", [id]);
    } catch (error) {
      throw new Error(`Database deletion failed: ${error.message}`);
    }
  }

  async updateUserPartial(id, updates) {
    const query = `
      UPDATE gearUsers
      SET 
        email = COALESCE($1, email)
      WHERE id = $2
    `;

    try {
      return await this.db.none(query, [updates.email, id]);
    } catch (error) {
      throw new Error(`Database update failed: ${error.message}`);
    }
  }

  async updateUserComplete(id, userData) {
    const query = `
      UPDATE gearUsers
      SET
        name = $1,
        email = $2
      WHERE id = $3
    `;

    try {
      return await this.db.none(query, [userData.name, userData.email, id]);
    } catch (error) {
      throw new Error(`Database update failed: ${error.message}`);
    }
  }
}

class GearGateway {
  constructor(gearConnector) {
    this.gearConnector = gearConnector;
  }

  toDomainObject(dbRow) {
    if (!dbRow) return null;
    
    return Gear.create({
      id: dbRow.id,
      ownerId: dbRow.owner_id,
      title: dbRow.title,
      description: dbRow.description,
      pricePerDay: dbRow.price_per_day,
      city: dbRow.city,
      state: dbRow.state,
      zip: dbRow.zip
    });
  }

  toDbFormat(gear) {
    return {
      ownerId: gear.ownerId,
      title: gear.title,
      description: gear.description,
      pricePerDay: gear.pricePerDay,
      city: gear.city,
      state: gear.state,
      zip: gear.zip
    };
  }

  async save(gear) {
    const dbFormat = this.toDbFormat(gear);
    const savedRow = await this.gearConnector.insertGear(dbFormat);
    return this.toDomainObject(savedRow);
  }

  async findById(id) {
    const dbRow = await this.gearConnector.findGearById(id);
    return this.toDomainObject(dbRow);
  }

  async findAll() {
    const dbRows = await this.gearConnector.findAllGear();
    return dbRows.map(row => this.toDomainObject(row));
  }

  async delete(id) {
    return await this.gearConnector.deleteGear(id);
  }

  async updatePartial(id, updates) {
    const dbUpdates = {
      title: updates.title,
      description: updates.description,
      pricePerDay: updates.pricePerDay
    };
    return await this.gearConnector.updateGearPartial(id, dbUpdates);
  }

  async updateComplete(id, gear) {
    const dbFormat = this.toDbFormat(gear);
    return await this.gearConnector.updateGearComplete(id, dbFormat);
  }
}

class BookingGateway {
  constructor(gearConnector) {
    this.gearConnector = gearConnector;
  }

  toBookingDomainObject(dbRow) {
    if (!dbRow) return null;
    
    return GearBooking.create({
      id: dbRow.id,
      gearId: dbRow.gear_id,
      renterId: dbRow.renter_id,
      startDate: dbRow.start_date,
      endDate: dbRow.end_date,
      status: dbRow.status
    });
  }

  toBookingDbFormat(booking) {
    return {
      gearId: booking.gearId,
      renterId: booking.renterId,
      startDate: booking.startDate,
      endDate: booking.endDate,
      status: booking.status
    };
  }

  async saveBooking(booking) {
    const dbFormat = this.toBookingDbFormat(booking);
    return await this.gearConnector.insertBooking(dbFormat);
  }

  async findAllBookings() {
    const dbRows = await this.gearConnector.findAllBookings();
    return dbRows.map(row => this.toBookingDomainObject(row));
  }

  async findBookingsByGearId(gearId) {
    const dbRows = await this.gearConnector.findBookingsByGearId(gearId);
    return dbRows.map(row => this.toBookingDomainObject(row));
  }

  async deleteBooking(id) {
    return await this.gearConnector.deleteBooking(id);
  }

  async updateBookingPartial(id, updates) {
    const dbUpdates = {
      renterId: updates.renterId,
      startDate: updates.startDate,
      endDate: updates.endDate,
      status: updates.status
    };
    return await this.gearConnector.updateBookingPartial(id, dbUpdates);
  }

  async updateBookingComplete(id, booking) {
    const dbFormat = this.toBookingDbFormat(booking);
    return await this.gearConnector.updateBookingComplete(id, dbFormat);
  }
}

class UserGateway {
  constructor(gearConnector) {
    this.gearConnector = gearConnector;
  }

  toUserDomainObject(dbRow) {
    if (!dbRow) return null;
    
    return GearUser.create({
      id: dbRow.id,
      name: dbRow.name,
      email: dbRow.email
    });
  }

  toUserDbFormat(user) {
    return {
      name: user.name,
      email: user.email
    };
  }

  async saveUser(user) {
    const dbFormat = this.toUserDbFormat(user);
    const savedRow = await this.gearConnector.insertUser(dbFormat);
    return this.toUserDomainObject(savedRow);
  }

  async findAllUsers() {
    const dbRows = await this.gearConnector.findAllUsers();
    return dbRows.map(row => this.toUserDomainObject(row));
  }

  async findUserById(id) {
    const dbRow = await this.gearConnector.findUserById(id);
    return this.toUserDomainObject(dbRow);
  }

  async deleteUser(id) {
    return await this.gearConnector.deleteUser(id);
  }

  async updateUserPartial(id, updates) {
    const dbUpdates = {
      email: updates.email
    };
    return await this.gearConnector.updateUserPartial(id, dbUpdates);
  }

  async updateUserComplete(id, user) {
    const dbFormat = this.toUserDbFormat(user);
    return await this.gearConnector.updateUserComplete(id, dbFormat);
  }
}

class GearService {
  constructor(gearGateway) {
    this.gearGateway = gearGateway;
  }

  async createGear(gearData) {
    const gear = Gear.create(gearData);
    
    const validation = gear.validate();
    if (!validation.isValid) {
      throw new ValidationError(validation.errors);
    }

    const sanitizedGear = gear.sanitize();
    
    await this.applyBusinessRules(sanitizedGear);
    
    return await this.gearGateway.save(sanitizedGear);
  }

  async applyBusinessRules(gear) {
    if (gear.pricePerDay < 0) {
      throw new BusinessRuleError('Price per day cannot be negative');
    }
    
    if (gear.pricePerDay > 10000) {
      throw new BusinessRuleError('Price per day cannot exceed $10,000');
    }
  }

  async getGearById(id) {
    if (!id) {
      throw new ValidationError(['Gear ID is required']);
    }
    
    return await this.gearGateway.findById(id);
  }

  async getAllGear() {
    return await this.gearGateway.findAll();
  }

  async deleteGear(id) {
    if (!id) {
      throw new ValidationError(['Gear ID is required']);
    }
    
    return await this.gearGateway.delete(id);
  }

  async updateGearPartial(id, updates) {
    if (!id) {
      throw new ValidationError(['Gear ID is required']);
    }

    if (updates.pricePerDay !== undefined && isNaN(updates.pricePerDay)) {
    throw new ValidationError(['price_per_day must be a number']);
  }

    return await this.gearGateway.updatePartial(id, updates);
  }

  async updateGearComplete(id, gearData) {
    if (!id) {
      throw new ValidationError(['Gear ID is required']);
    }

    const gear = Gear.create(gearData);
    const validation = gear.validate();
    if (!validation.isValid) {
      throw new ValidationError(validation.errors);
    }

    const sanitizedGear = gear.sanitize();
    await this.applyBusinessRules(sanitizedGear);

    return await this.gearGateway.updateComplete(id, sanitizedGear);
  }
}

class BookingService {
  constructor(bookingGateway) {
    this.bookingGateway = bookingGateway;
  }

  async createBooking(bookingData) {
    const booking = GearBooking.create({ ...bookingData, status: 'pending' });
    
    const validation = booking.validate();
    if (!validation.isValid) {
      throw new ValidationError(validation.errors);
    }

    return await this.bookingGateway.saveBooking(booking);
  }

  async getAllBookings() {
    return await this.bookingGateway.findAllBookings();
  }

  async getBookingsByGearId(gearId) {
    if (!gearId) {
      throw new ValidationError(['Gear ID is required']);
    }
    
    return await this.bookingGateway.findBookingsByGearId(gearId);
  }

  async deleteBooking(id) {
    if (!id) {
      throw new ValidationError(['Booking ID is required']);
    }
    
    return await this.bookingGateway.deleteBooking(id);
  }

  async updateBookingPartial(id, updates) {
    if (!id) {
      throw new ValidationError(['Booking ID is required']);
    }

    return await this.bookingGateway.updateBookingPartial(id, updates);
  }

  async updateBookingComplete(id, bookingData) {
    if (!id) {
      throw new ValidationError(['Booking ID is required']);
    }

    const booking = GearBooking.create(bookingData);
    const validation = booking.validate();
    if (!validation.isValid) {
      throw new ValidationError(validation.errors);
    }

    return await this.bookingGateway.updateBookingComplete(id, booking);
  }
}

class UserService {
  constructor(userGateway) {
    this.userGateway = userGateway;
  }

  async createUser(userData) {
    const user = GearUser.create(userData);
    
    const validation = user.validate();
    if (!validation.isValid) {
      throw new ValidationError(validation.errors);
    }

    const sanitizedUser = user.sanitize();
    
    return await this.userGateway.saveUser(sanitizedUser);
  }

  async getAllUsers() {
    return await this.userGateway.findAllUsers();
  }

  async getUserById(id) {
    if (!id) {
      throw new ValidationError(['User ID is required']);
    }
    
    return await this.userGateway.findUserById(id);
  }

  async deleteUser(id) {
    if (!id) {
      throw new ValidationError(['User ID is required']);
    }
    
    return await this.userGateway.deleteUser(id);
  }

  async updateUserPartial(id, updates) {
    if (!id) {
      throw new ValidationError(['User ID is required']);
    }

    return await this.userGateway.updateUserPartial(id, updates);
  }

  async updateUserComplete(id, userData) {
    if (!id) {
      throw new ValidationError(['User ID is required']);
    }

    const user = GearUser.create(userData);
    const validation = user.validate();
    if (!validation.isValid) {
      throw new ValidationError(validation.errors);
    }

    const sanitizedUser = user.sanitize();

    return await this.userGateway.updateUserComplete(id, sanitizedUser);
  }
}

class ValidationError extends Error {
  constructor(errors) {
    super('Validation failed');
    this.name = 'ValidationError';
    this.errors = errors;
    this.statusCode = 400;
  }
}

class BusinessRuleError extends Error {
  constructor(message) {
    super(message);
    this.name = 'BusinessRuleError';
    this.statusCode = 422;
  }
}

class NotFoundError extends Error {
  constructor(message = 'Resource not found') {
    super(message);
    this.name = 'NotFoundError';
    this.statusCode = 404;
  }
}

const createGearHandlers = (db) => {
  const gearConnector = new GearConnector(db);
  const gearGateway = new GearGateway(gearConnector);
  const bookingGateway = new BookingGateway(gearConnector);
  const userGateway = new UserGateway(gearConnector);
  
  const gearService = new GearService(gearGateway);
  const bookingService = new BookingService(bookingGateway);
  const userService = new UserService(userGateway);

  const handleGetGear = async (req, res) => {
    try {
      const gear = await gearService.getAllGear();
      res.status(200).json(gear);
    } catch (error) {
      handleGearError(error, res);
    }
  };

  const handleGetOneGear = async (req, res) => {
    try {
      const { id } = req.params;
      const gear = await gearService.getGearById(id);
      
      if (!gear) {
        throw new NotFoundError('Gear not found');
      }
      
      res.status(200).json(gear);
    } catch (error) {
      handleGearError(error, res);
    }
  };

  const handlePostGear = async (req, res) => {
    try {
      const gearData = {
        ownerId: req.body.owner_id,
        title: req.body.title,
        description: req.body.description,
        pricePerDay: req.body.price_per_day,
        city: req.body.city,
        state: req.body.state,
        zip: req.body.zip
      };

      const createdGear = await gearService.createGear(gearData);
      
      res.status(201).json([createdGear]);
    } catch (error) {
      handleGearError(error, res);
    }
  };

  const handleDeleteGear = async (req, res) => {
    try {
      const { id } = req.params;
      await gearService.deleteGear(id);
      res.status(200).json({ message: "Item deleted successfully" });
    } catch (error) {
      handleGearError(error, res);
    }
  };

  const handlePatchGear = async (req, res) => {
    try {
      const { id } = req.params;
      const { title, description, price_per_day } = req.body;

      await gearService.updateGearPartial(id, {
        title,
        description,
        pricePerDay: price_per_day
      });
      
      res.status(200).json({ message: "Gear updated successfully" });
    } catch (error) {
      handleGearError(error, res);
    }
  };

  const handlePutGear = async (req, res) => {
    try {
      const { id } = req.params;
      const gearData = {
        ownerId: req.body.owner_id,
        title: req.body.title,
        description: req.body.description,
        pricePerDay: req.body.price_per_day,
        city: req.body.city,
        state: req.body.state,
        zip: req.body.zip
      };

      await gearService.updateGearComplete(id, gearData);
      
      res.status(200).json({ message: "Gear updated successfully" });
    } catch (error) {
      handleGearError(error, res);
    }
  };

  const handleGetGearBookings = async (req, res) => {
    try {
      const bookings = await bookingService.getAllBookings();
      res.status(200).json(bookings);
    } catch (error) {
      handleGearError(error, res);
    }
  };

  const handleGetOneGearBooking = async (req, res) => {
    try {
      const { id } = req.params;
      const bookings = await bookingService.getBookingsByGearId(id);
      res.status(200).json(bookings);
    } catch (error) {
      handleGearError(error, res);
    }
  };

  const handlePostGearBookings = async (req, res) => {
    try {
      const bookingData = {
        gearId: req.body.gear_id,
        renterId: req.body.renter_id,
        startDate: req.body.start_date,
        endDate: req.body.end_date
      };

      await bookingService.createBooking(bookingData);
      
      res.status(201).json({
        message: "Booking added successfully",
      });
    } catch (error) {
      handleGearError(error, res);
    }
  };

  const handleDeleteGearBookings = async (req, res) => {
    try {
      const { id } = req.params;
      await bookingService.deleteBooking(id);
      res.status(200).json({ message: "Item deleted successfully" });
    } catch (error) {
      handleGearError(error, res);
    }
  };

  const handlePatchGearBookings = async (req, res) => {
    try {
      const { id } = req.params;
      const { renter_id, start_date, end_date, status } = req.body;

      await bookingService.updateBookingPartial(id, {
        renterId: renter_id,
        startDate: start_date,
        endDate: end_date,
        status
      });
      
      res.status(200).json({ message: "Gear booking updated successfully" });
    } catch (error) {
      handleGearError(error, res);
    }
  };

  const handlePutGearBooking = async (req, res) => {
    try {
      const { id } = req.params;
      const bookingData = {
        gearId: req.body.gear_id,
        renterId: req.body.renter_id,
        startDate: req.body.start_date,
        endDate: req.body.end_date,
        status: req.body.status
      };

      await bookingService.updateBookingComplete(id, bookingData);
      
      res.status(200).json({ message: "Booking updated successfully" });
    } catch (error) {
      handleGearError(error, res);
    }
  };

  const handleGetGearUsers = async (req, res) => {
    try {
      const users = await userService.getAllUsers();
      res.status(200).json(users);
    } catch (error) {
      handleGearError(error, res);
    }
  };

  const handleGetOneGearUser = async (req, res) => {
    try {
      const { id } = req.params;
      const user = await userService.getUserById(id);
      
      if (!user) {
        throw new NotFoundError('User not found');
      }
      
      res.status(200).json(user);
    } catch (error) {
      handleGearError(error, res);
    }
  };

  const handlePostGearUser = async (req, res) => {
    try {
      const userData = {
        name: req.body.name,
        email: req.body.email
      };

      const createdUser = await userService.createUser(userData);
      
      res.status(201).json([createdUser]);
    } catch (error) {
      handleGearError(error, res);
    }
  };

  const handleDeleteGearUser = async (req, res) => {
    try {
      const { id } = req.params;
      await userService.deleteUser(id);
      res.status(200).json({ message: "User deleted successfully" });
    } catch (error) {
      handleGearError(error, res);
    }
  };

  const handlePatchGearUser = async (req, res) => {
    try {
      const { id } = req.params;
      const { email } = req.body;

      await userService.updateUserPartial(id, { email });
      
      res.status(200).json({ message: "User updated successfully" });
    } catch (error) {
      handleGearError(error, res);
    }
  };

  const handlePutGearUser = async (req, res) => {
    try {
      const { id } = req.params;
      const userData = {
        name: req.body.name,
        email: req.body.email
      };

      await userService.updateUserComplete(id, userData);
      
      res.status(200).json({ message: "User updated successfully" });
    } catch (error) {
      handleGearError(error, res);
    }
  };

  const handleGearError = (error, res) => {
    console.error('Gear operation failed:', error);
    
    if (error instanceof ValidationError) {
      if (error.errors.length === 1) {
        return res.status(error.statusCode).json({ 
          error: error.errors[0] 
        });
      }
      return res.status(error.statusCode).json({ 
        error: 'Validation failed', 
        details: error.errors 
      });
    }
    
    if (error instanceof BusinessRuleError || error instanceof NotFoundError) {
      return res.status(error.statusCode).json({ 
        error: error.message 
      });
    }
    
    res.status(500).json({ 
      error: 'Internal server error',
      details: error.message 
    });
  };

  return {
    handleGetGear,
    handlePostGear,
    handleGetGearBookings,
    handlePostGearBookings,
    handleDeleteGear,
    handleDeleteGearBookings,
    handlePatchGear,
    handlePatchGearBookings,
    handleGetOneGear,
    handleGetOneGearBooking,
    handlePutGearBooking,
    handlePutGear,
    handleGetGearUsers,
    handleGetOneGearUser,
    handlePostGearUser,
    handleDeleteGearUser,
    handlePutGearUser,
    handlePatchGearUser,
  };
};

export {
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
};

export default createGearHandlers;