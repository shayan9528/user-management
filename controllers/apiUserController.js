const userModel = require('../models/userModel');
const { HttpError } = require('../config/errors');

async function listUsers(req, res) {
  res.json({ users: await userModel.findAll() });
}

async function getUser(req, res) {
  const user = await userModel.findById(req.params.id);
  if (!user) throw new HttpError(404, 'User not found.');
  res.json({ user });
}

async function createUser(req, res) {
  const user = await userModel.create(req.body);
  res.status(201).json({ message: 'User created successfully.', user });
}

async function updateUser(req, res) {
  const existingUser = await userModel.findById(req.params.id);
  if (!existingUser) throw new HttpError(404, 'User not found.');

  const user = await userModel.update(req.params.id, req.body);
  res.json({ message: 'User updated successfully.', user });
}

async function deleteUser(req, res) {
  const deleted = await userModel.remove(req.params.id);
  if (!deleted) throw new HttpError(404, 'User not found.');
  res.json({ message: 'User deleted successfully.' });
}

module.exports = { listUsers, getUser, createUser, updateUser, deleteUser };
