const bcrypt = require('bcryptjs');

const User = require('../models/User');

const UserSession =
    require('../models/UserSession');

const {
    generateSessionToken,
    hashToken
} = require('../services/sessionService');

exports.showLogin = (req, res) => {

    res.render('auth/login');
};

exports.showRegister = (req, res) => {

    res.render('auth/register');
};

exports.register = async (req, res) => {

    try {

        const {
            name,
            email,
            password
        } = req.body;

        const exists =
            await User.findOne({ email });

        if (exists) {
            return res.send(
                'Email already exists'
            );
        }

        const passwordHash =
            await bcrypt.hash(password, 10);

        await User.create({

            name,

            email,

            passwordHash
        });

        res.redirect('/login');

    } catch (err) {

        console.log(err);

        res.send('Registration failed');
    }
};

exports.login = async (req, res) => {

    try {

        const {
            email,
            password,
            remember
        } = req.body;

        const user =
            await User.findOne({ email });

        if (!user) {
            return res.send(
                'Invalid credentials'
            );
        }

        const isMatch =
            await bcrypt.compare(
                password,
                user.passwordHash
            );

        if (!isMatch) {
            return res.send(
                'Invalid credentials'
            );
        }

        const rawToken =
            generateSessionToken();

        const hashedToken =
            hashToken(rawToken);

        const expiresAt =
            remember
                ? new Date(
                    Date.now() +
                    30 * 24 * 60 * 60 * 1000
                )
                : new Date(
                    Date.now() +
                    24 * 60 * 60 * 1000
                );

        await UserSession.create({

            userId: user._id,

            sessionToken:
                hashedToken,

            ipAddress: req.ip,

            userAgent:
                req.headers[
                    'user-agent'
                ],

            rememberMe:
                !!remember,

            expiresAt
        });

        res.cookie(
            'session_token',
            rawToken,
            {
                httpOnly: true,
                secure: false,
                sameSite: 'strict',
                expires: expiresAt
            }
        );

        if (user.role === 'admin') {

            return res.redirect(
                '/dashboard/admin'
            );
        }

        res.redirect(
            '/dashboard/user'
        );

    } catch (err) {

        console.log(err);

        res.send('Login failed');
    }
};

exports.logout = async (
    req,
    res
) => {

    try {

        const token =
            req.cookies.session_token;

        if (token) {

            const hashed =
                hashToken(token);

            await UserSession.updateOne(
                {
                    sessionToken: hashed
                },
                {
                    revokedAt: new Date()
                }
            );
        }

        res.clearCookie(
            'session_token'
        );

        res.redirect('/login');

    } catch (err) {

        console.log(err);

        res.send('Logout failed');
    }
};