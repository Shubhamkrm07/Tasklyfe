const express = require('express');
const router = express.Router();


const authMiddleware = require('../middleware/authMiddleware'); 
const protectRoute = authMiddleware.protect || authMiddleware.verifyToken || authMiddleware.auth || authMiddleware;


const {
  getGlobalTasks,
  getTasks,
  createTask,
  updateTask,
  updateTaskStatus,
  deleteTask
} = require('../controllers/taskController');



router.get('/global/all', protectRoute, getGlobalTasks);

router.get('/:workspaceId', protectRoute, getTasks);
router.post('/', protectRoute, createTask);
router.put('/:id', protectRoute, updateTask);
router.put('/:id/status', protectRoute, updateTaskStatus);
router.delete('/:id', protectRoute, deleteTask);

module.exports = router;