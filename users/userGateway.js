// users/userGateway.js
export class UserGateway {
    constructor(userConnector) {
        this.userConnector = userConnector;
    }

    async getAllUsers(filters = {}) {
        const rawUsers = await this.userConnector.findAll(filters);
        return rawUsers.map(this._mapToUser);
    }

    async getUserById(id) {
        const rawUser = await this.userConnector.findById(id);
        if (!rawUser) return null;
        return this._mapToUser(rawUser);
    }

    async getUserWithStats(id) {
        const rawUser = await this.userConnector.findById(id);
        if (!rawUser) return null;

        const taskStats = await this.userConnector.getTaskStatsForUser(id);
        const user = this._mapToUser(rawUser);
        
        user.task_statistics = {
            total_tasks: parseInt(taskStats.total_tasks),
            completed_tasks: parseInt(taskStats.completed_tasks),
            in_progress_tasks: parseInt(taskStats.in_progress_tasks),
            pending_tasks: parseInt(taskStats.pending_tasks)
        };

        return user;
    }

    async getUsersWithPagination(filters = {}) {
        const users = await this.getAllUsers(filters);
        const total = await this.userConnector.countAll(filters);
        
        const limit = parseInt(filters.limit || 50);
        const offset = parseInt(filters.offset || 0);
        
        return {
            users: users,
            pagination: {
                total,
                limit,
                offset,
                hasMore: offset + limit < total
            }
        };
    }

    async createUser(userData) {
        const rawUser = await this.userConnector.create(userData);
        return this._mapToUser(rawUser);
    }

    async updateUser(id, userData) {
        const rawUser = await this.userConnector.update(id, userData);
        return this._mapToUser(rawUser);
    }

    async partialUpdateUser(id, updates) {
        const rawUser = await this.userConnector.partialUpdate(id, updates);
        return this._mapToUser(rawUser);
    }

    async deleteUser(id) {
        const rawUser = await this.userConnector.delete(id);
        return this._mapToUser(rawUser);
    }

    async getUserTasks(userId, filters = {}) {
        const user = await this.getUserById(userId);
        if (!user) return null;

        const tasks = await this.userConnector.findTasksForUser(userId, filters);
        
        return {
            user: { id: user.id, name: user.name },
            tasks: tasks || [],
            total_tasks: tasks?.length || 0
        };
    }

    _mapToUser(rawUser) {
        return {
            id: rawUser.id,
            name: rawUser.name,
            email: rawUser.email,
            role: rawUser.role,
            avatar_url: rawUser.avatar_url,
            created_date: rawUser.created_date,
            updated_date: rawUser.updated_date
        };
    }
}