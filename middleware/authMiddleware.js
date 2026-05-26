const UserSession =
    require('../models/UserSession');

const User =
    require('../models/User');

const {
    hashToken
} = require('../services/sessionService');

exports.auth = async (
    req,
    res,
    next
) => {

    try {

        const token =
            req.cookies.session_token;

        if (!token) {
            return res.redirect('/login');
        }

        const hashed =
            hashToken(token);

        const session =
            await UserSession.findOne({

                sessionToken: hashed,

                revokedAt: null,

                expiresAt: {
                    $gt: new Date()
                }
            });

        if (!session) {
            return res.redirect('/login');
        }

        const user =
            await User.findById(
                session.userId
            );

        if (!user) {
            return res.redirect('/login');
        }

        req.user = user;

        next();

    } catch (err) {

        console.log(err);

        return res.redirect('/login');
    }
};