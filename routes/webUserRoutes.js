const express = require('express');
const asyncHandler = require('../middlewares/asyncHandler');
const { validateRequest } = require('../middlewares/validation');
const { userIdParam, createUser, updateUser } = require('../middlewares/userValidation');
const controller = require('../controllers/webUserController');

const router = express.Router();

router.get('/', asyncHandler(controller.listUsers));
router.get('/new', controller.newUser);
router.post('/', (req, res, next) => {
  req.validationReturnTo = '/users/new';
  next();
}, createUser, validateRequest, asyncHandler(controller.createUser));
router.get('/:id/edit', userIdParam, validateRequest, asyncHandler(controller.editUser));
router.post('/:id/edit', userIdParam, (req, res, next) => {
  req.validationReturnTo = `/users/${req.params.id}/edit`;
  next();
}, updateUser, validateRequest, asyncHandler(controller.updateUser));
router.get('/:id', userIdParam, validateRequest, asyncHandler(controller.getUser));
router.post('/:id/delete', userIdParam, validateRequest, asyncHandler(controller.deleteUser));

module.exports = router;
