const userModel = require('../models/userModel');
const { HttpError } = require('../config/errors');

function renderUsers(req, res, users) {
  res.render('users/index', {
    users,
    message: req.query.message || null,
    error: req.query.error || null
  });
}

async function listUsers(req, res) {
  renderUsers(req, res, await userModel.findAll());
}

function newUser(req, res) {
  res.render('users/form', {
    user: {},
    action: '/users',
    title: 'Add user',
    error: req.query.error || null,
    isEdit: false
  });
}

async function createUser(req, res) {
  await userModel.create(req.body);
  res.redirect('/users?message=' + encodeURIComponent('User created successfully.'));
}

async function getUser(req, res) {
  const user = await userModel.findById(req.params.id);
  if (!user) throw new HttpError(404, 'User not found.');
  res.render('users/show', { user, message: req.query.message || null });
}

async function editUser(req, res) {
  const user = await userModel.findById(req.params.id);
  if (!user) throw new HttpError(404, 'User not found.');
  res.render('users/form', {
    user,
    action: `/users/${user.id}/edit`,
    title: 'Edit user',
    error: req.query.error || null,
    isEdit: true
  });
}

async function updateUser(req, res) {
  const user = await userModel.findById(req.params.id);
  if (!user) throw new HttpError(404, 'User not found.');
  await userModel.update(req.params.id, req.body);
  res.redirect(`/users/${user.id}?message=${encodeURIComponent('User updated successfully.')}`);
}

async function deleteUser(req, res) {
  const deleted = await userModel.remove(req.params.id);
  if (!deleted) throw new HttpError(404, 'User not found.');
  res.redirect('/users?message=' + encodeURIComponent('User deleted successfully.'));
}

module.exports = { listUsers, newUser, createUser, getUser, editUser, updateUser, deleteUser };
