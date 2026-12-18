const express = require('express');
const asyncHandler = require('../middlewares/asyncHandler');
const { validateRequest } = require('../middlewares/validation');
const { userIdParam, createUser, updateUser } = require('../middlewares/userValidation');
const controller = require('../controllers/apiUserController');

const router = express.Router();

router.get('/', asyncHandler(controller.listUsers));
router.post('/', createUser, validateRequest, asyncHandler(controller.createUser));
router.get('/:id', userIdParam, validateRequest, asyncHandler(controller.getUser));
router.put('/:id', userIdParam, updateUser, validateRequest, asyncHandler(controller.updateUser));
router.delete('/:id', userIdParam, validateRequest, asyncHandler(controller.deleteUser));

module.exports = router;
