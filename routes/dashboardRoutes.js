const express = require('express');

const router = express.Router();

const {
    auth
} = require('../middleware/authMiddleware');

const {
    role
} = require('../middleware/roleMiddleware');

router.get(
    '/admin',
    auth,
    role('admin'),
    (req, res) => {

        res.render(
            'dashboard/admin',
            {
                user: req.user
            }
        );
    }
);

router.get(
    '/user',
    auth,
    role('user', 'admin'),
    (req, res) => {

        res.render(
            'dashboard/user',
            {
                user: req.user
            }
        );
    }
);

module.exports = router;