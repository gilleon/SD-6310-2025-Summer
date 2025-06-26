import { userService } from "../userService.js";

const getUsers = async (request, response) => {
  try {
    let { role } = request.query;
    let users = await userService.getUsers();
    if (role && role.trim() !== "") {
      users = users.filter((user) => user.role === role);
    }
    response.json(users);
  } catch (error) {
    response.status(500).json({ error: "Server error :/" });
  }
}

export { getUsers };