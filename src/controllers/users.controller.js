import {
  users, findUserById, findUserByEmail, addUser, updateUser, removeUser
} from "../data/users.js";

const userNotFound = (res) => res.status(404).json({ message: "User not found" });
const emailTaken = (res) => res.status(409).json({ message: "email already exists" });

// password-ыг rest operator-оор хасна
const toPublic = ({ password, ...rest }) => rest;

export function list(req, res) {
  res.json({ count: users.length, data: users.map(toPublic) });
}

export function getOne(req, res) {
  const user = findUserById(Number(req.params.id));
  if (!user) return userNotFound(res);
  res.json(toPublic(user));
}

export function create(req, res) {
  const { name, email, password } = req.body ?? {};
  if (!email) {
    return res.status(400).json({ message: "email is required" });
  }
  if (findUserByEmail(email)) return emailTaken(res);
  res.status(201).json(toPublic(addUser({ name, email, password })));
}

export function update(req, res) {
  const id = Number(req.params.id);
  if (!findUserById(id)) return userNotFound(res);

  const { email } = req.body ?? {};
  const owner = email && findUserByEmail(email);
  if (owner && owner.id !== id) return emailTaken(res);

  res.json(toPublic(updateUser(id, req.body ?? {})));
}

export function remove(req, res) {
  if (!removeUser(Number(req.params.id))) return userNotFound(res);
  res.status(204).send();
}
