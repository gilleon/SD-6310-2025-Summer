// users/userFactory.js
import { UserConnector } from './userConnector.js';
import { UserGateway } from './userGateway.js';
import { UserService } from './userService.js';

export function createUserService(db) {
    const userConnector = new UserConnector(db);
    const userGateway = new UserGateway(userConnector);
    const userService = new UserService(userGateway);
    return userService;
}