const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const UserSchema = new mongoose.Schema(
{
    name: {
        type: String,
        required: [true, 'Please provide full name']
    },
    email: {
        type: String,
        required: [true, 'Please provide email address'],
        unique: true,
        match: [
            /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/,
            'Please provide a valid email structure'
        ]
    },
    password: {
        type: String,
        required: [true, 'Please add a secure password'],
        minlength: 6,
        select: false
    },
    role: {
        type: String,
        enum: ['Admin', 'Manager', 'Employee'],
        default: 'Employee'
    }
},
{
    timestamps: true
});

UserSchema.methods.matchPasswords = async function (enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', UserSchema);