// userService.js
export const userService = {
  getUsers: async () => {
    return [
      { id: 1, name: "Alice", role: "customer" },
      { id: 2, name: "Bob", role: "admin" },
      { id: 3, name: "Kris", role: "admin" },
      
    ];
  },
};
