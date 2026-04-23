const express = require('express');
const router = express.Router();


const authMiddleware = require('../middleware/authMiddleware'); 

const protectRoute = authMiddleware.protect || authMiddleware.verifyToken || authMiddleware.auth || authMiddleware;


const {
  globalSearch,
  getUserWorkspaces,
  createWorkspace,
  getWorkspaceById,
  addMember,
  updateMemberRole,
  removeMember,
  deleteWorkspace,
  addManualFile,
  deleteFile,
  addNotice,
  deleteNotice,
  getGlobalActivities, 
  logActivity,
  deleteActivity,      
  clearAllActivities   
} = require('../controllers/workspaceController');


router.get('/search', protectRoute, globalSearch);


router.get('/activities/global', protectRoute, getGlobalActivities);
router.delete('/activities/global/clear', protectRoute, clearAllActivities); 


router.get('/', protectRoute, getUserWorkspaces);
router.post('/', protectRoute, createWorkspace);


router.get('/:id', protectRoute, getWorkspaceById);
router.delete('/:id', protectRoute, deleteWorkspace);


router.post('/:id/members', protectRoute, addMember);
router.put('/:id/members/:memberId', protectRoute, updateMemberRole);
router.delete('/:id/members/:memberId', protectRoute, removeMember);


router.post('/:id/files', protectRoute, addManualFile);
router.delete('/:id/files/:fileId', protectRoute, deleteFile); 

 
router.post('/:id/notices', protectRoute, addNotice);
router.delete('/:id/notices/:noticeId', protectRoute, deleteNotice);


router.post('/:id/activities', protectRoute, logActivity);
router.delete('/:id/activities/:activityId', protectRoute, deleteActivity); 

module.exports = router;