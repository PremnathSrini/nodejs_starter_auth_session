const mongoose = require('mongoose');

const apiTokenSchema = new mongoose.Schema({

    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },

    tokenHash: {
        type: String,
        required: true
    },

    tokenName: String,

    deviceName: String,

    ipAddress: String,

    lastUsedAt: Date,

    expiresAt: Date,

    revokedAt: Date

}, {
    timestamps: true
});

module.exports =
    mongoose.model('ApiToken', apiTokenSchema);