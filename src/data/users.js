export const users = [
  { id: 1, name: "Bat", email: "bat@example.com", password: "test1234" }
];

let nextId = 2;

export function findUserById(id) {
  return users.find((user) => user.id === id);
}

export function findUserByEmail(email) {
  return users.find((user) => user.email === email);
}

export function addUser(input) {
  const user = { id: nextId++, ...input };
  users.push(user);
  return user;
}

export function updateUser(id, changes) {
  const user = findUserById(id);
  if (!user) return null;

  const { id: _ignored, ...safe } = changes;
  Object.assign(user, safe);
  return user;
}

export function removeUser(id) {
  const index = users.findIndex((user) => user.id === id);
  if (index === -1) return false;

  users.splice(index, 1);
  return true;
}
