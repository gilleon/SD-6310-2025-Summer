// users/userService.js
export class UserService {
    constructor(userGateway) {
        this.userGateway = userGateway;
    }

    async getUsers(filters = {}) {
        const validatedFilters = this._validateFilters(filters);
        return await this.userGateway.getAllUsers(validatedFilters);
    }

    async getUsersWithPagination(filters = {}) {
        const validatedFilters = this._validateFilters(filters);
        return await this.userGateway.getUsersWithPagination(validatedFilters);
    }

    async getUserById(id) {
        if (!this._isValidId(id)) {
            throw new Error('Invalid user ID');
        }
        return await this.userGateway.getUserById(id);
    }

    async getUserWithStatistics(id) {
        if (!this._isValidId(id)) {
            throw new Error('Invalid user ID');
        }
        
        const user = await this.userGateway.getUserWithStats(id);
        if (!user) {
            throw new Error('User not found');
        }
        return user;
    }

    async createUser(userData) {
        this._validateUserData(userData);
        
        const cleanUserData = {
            name: userData.name.trim(),
            email: userData.email.toLowerCase().trim(),
            role: userData.role || 'user',
            avatar_url: userData.avatar_url || null
        };

        return await this.userGateway.createUser(cleanUserData);
    }

    async updateUser(id, userData) {
        if (!this._isValidId(id)) {
            throw new Error('Invalid user ID');
        }
        
        this._validateUserData(userData);
        
        const cleanUserData = {
            name: userData.name.trim(),
            email: userData.email.toLowerCase().trim(),
            role: userData.role || 'user',
            avatar_url: userData.avatar_url || null
        };

        return await this.userGateway.updateUser(id, cleanUserData);
    }

    async partialUpdateUser(id, updates) {
        if (!this._isValidId(id)) {
            throw new Error('Invalid user ID');
        }

        if (Object.keys(updates).length === 0) {
            throw new Error('No fields to update');
        }

        this._validatePartialUpdate(updates);
        
        const cleanUpdates = {};
        if (updates.name !== undefined) {
            cleanUpdates.name = updates.name.trim();
        }
        if (updates.email !== undefined) {
            cleanUpdates.email = updates.email.toLowerCase().trim();
        }
        if (updates.role !== undefined) {
            cleanUpdates.role = updates.role;
        }
        if (updates.avatar_url !== undefined) {
            cleanUpdates.avatar_url = updates.avatar_url;
        }

        return await this.userGateway.partialUpdateUser(id, cleanUpdates);
    }

    async deleteUser(id) {
        if (!this._isValidId(id)) {
            throw new Error('Invalid user ID');
        }
        return await this.userGateway.deleteUser(id);
    }

    async getUserTasks(userId, filters = {}) {
        if (!this._isValidId(userId)) {
            throw new Error('Invalid user ID');
        }

        const validatedFilters = this._validateTaskFilters(filters);
        const result = await this.userGateway.getUserTasks(userId, validatedFilters);
        
        if (!result) {
            throw new Error('User not found');
        }
        
        return result;
    }

    _isValidId(id) {
        return id && !isNaN(parseInt(id));
    }

    _validateUserData(userData) {
        if (!userData.name || !userData.email) {
            throw new Error('Name and email are required');
        }
        
        if (userData.name.trim().length === 0) {
            throw new Error('Name cannot be empty');
        }
        
        if (!this._isValidEmail(userData.email)) {
            throw new Error('Valid email is required');
        }
    }

    _validatePartialUpdate(updates) {
        if (updates.name !== undefined && (!updates.name || updates.name.trim().length === 0)) {
            throw new Error('Name cannot be empty');
        }
        
        if (updates.email !== undefined && !this._isValidEmail(updates.email)) {
            throw new Error('Valid email is required');
        }
    }

    _validateFilters(filters) {
        const validatedFilters = {};
        
        if (filters.role) {
            validatedFilters.role = filters.role;
        }
        
        if (filters.search) {
            validatedFilters.search = filters.search;
        }
        
        if (filters.limit) {
            const limit = parseInt(filters.limit);
            validatedFilters.limit = limit > 0 && limit <= 100 ? limit : 50;
        }
        
        if (filters.offset) {
            const offset = parseInt(filters.offset);
            validatedFilters.offset = offset >= 0 ? offset : 0;
        }
        
        return validatedFilters;
    }

    _validateTaskFilters(filters) {
        const validatedFilters = {};
        
        if (filters.task_status) {
            validatedFilters.task_status = filters.task_status;
        }
        
        if (filters.priority) {
            validatedFilters.priority = filters.priority;
        }
        
        if (filters.limit) {
            const limit = parseInt(filters.limit);
            validatedFilters.limit = limit > 0 && limit <= 100 ? limit : 50;
        }
        
        if (filters.offset) {
            const offset = parseInt(filters.offset);
            validatedFilters.offset = offset >= 0 ? offset : 0;
        }
        
        return validatedFilters;
    }

    _isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
}