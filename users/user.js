import { userService } from "../userService.js";

const handleGetUsers = async (db, req, res) => {
  try {
    let { role } = req.query;
    let users = await userService.getUsers();
    if (role && role.trim() !== "") {
      users = users.filter((user) => user.role === role);
    }
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: "Server error :/" });
  }
};

const handleGetUsersCount = async (db, req, res) => {
  const users = await userService.getUsers();
  res.status(200).json({ count: users.length });
};

export { handleGetUsers, handleGetUsersCount }; 