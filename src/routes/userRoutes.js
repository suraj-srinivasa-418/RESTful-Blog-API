import express from 'express';
import { authenticate } from '../middleware/authentication.js';
import { authorizeRoles } from '../middleware/authorizeRoles.js';
import { validateUpdateUser, validateRole } from '../middleware/userValidators.js';
import {
  getAllUsersHandler,
  getMeHandler,
  updateMeHandler,
  deleteMeHandler,
  getMyPostsHandler,
  patchUserRoleHandler,
} from '../controllers/userController.js';

const router = express.Router();

// Admin: list all users
router.get('/', authenticate, authorizeRoles('ADMIN'), getAllUsersHandler);

// Current user routes
router.get('/me', authenticate, getMeHandler);
router.put('/me', authenticate, validateUpdateUser, updateMeHandler);
router.delete('/me', authenticate, deleteMeHandler);
router.get('/me/posts', authenticate, getMyPostsHandler);

// Admin: update any user's role
router.patch('/:id/role', authenticate, authorizeRoles('ADMIN'), validateRole, patchUserRoleHandler);

export default router;
