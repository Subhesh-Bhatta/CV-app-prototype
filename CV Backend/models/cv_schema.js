const mongoose = require('mongoose');

const experienceSchema = new mongoose.Schema({
    title: String,
    company: String,
    duration: String,
    responsibilities: [String],
});

const educationSchema = new mongoose.Schema({
    degree: String,
    institution: String,
    graduationYear: String,
});

const cvSchema = new mongoose.Schema({
    personName: {
        type: String,
        required: [true, 'Person name is required'],
    },
    image: String,
    positions: [String],
    about: [String],
    interests: [String],
    education: educationSchema,
    experience: [experienceSchema],
    skills: [String],
    certifications: [String],
    phoneNumbers: [String],
});

const CvModel = mongoose.model('Cv', cvSchema);

module.exports = CvModel;
