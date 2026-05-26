const mongoose = require('mongoose');

const userSessionSchema = new mongoose.Schema({

    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },

    sessionToken: {
        type: String,
        required: true,
        unique: true
    },

    csrfToken: String,

    ipAddress: String,

    userAgent: String,

    deviceName: String,

    isMobile: {
        type: Boolean,
        default: false
    },

    rememberMe: {
        type: Boolean,
        default: false
    },

    lastActivityAt: {
        type: Date,
        default: Date.now
    },

    expiresAt: Date,

    revokedAt: Date

}, {
    timestamps: true
});

module.exports =
    mongoose.model('UserSession', userSessionSchema);