const express = require('express');

const router = express.Router();

const authController =
    require('../controllers/authController');

const {
    auth
} = require('../middleware/authMiddleware');

router.get(
    '/login',
    authController.showLogin
);

router.get(
    '/register',
    authController.showRegister
);

router.post(
    '/register',
    authController.register
);

router.post(
    '/login',
    authController.login
);

router.post(
    '/logout',
    auth,
    authController.logout
);

module.exports = router;