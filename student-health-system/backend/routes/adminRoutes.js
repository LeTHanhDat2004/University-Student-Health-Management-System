const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.use(protect, authorize('admin'));

router.route('/users')
  .post(adminController.createUser)
  .get(adminController.getUsers);
  
router.route('/users/:id')
    .delete(adminController.deleteUser);

module.exports = router;