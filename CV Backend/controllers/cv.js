const cv = require('../models/cv_schema');

const getAllCVs = async (req, res) => {
    const { personName, positions, about, interest, education, experience, skills, certifications, phone_num, sort, fields } = req.query;
    const queryObject = {};

    if (personName) {
        // Case-insensitive partial matching
        queryObject.personName = { $regex: new RegExp(personName, 'i') };
    }

    if (positions && positions.length > 0) {
        // Case-insensitive partial match for each position in the array
        queryObject.positions = { $in: positions.map(pos => new RegExp(pos, 'i')) };
    }
    if (about && about.length > 0) {
        // Case-insensitive partial match for each position in the array
        queryObject.about = { $in: about.map(ab => new RegExp(ab, 'i')) };
    }
    if (interest && interest.length > 0) {
        // Case-insensitive partial match for each position in the array
        queryObject.interest = { $in: interest.map(inte => new RegExp(inte, 'i')) };
    }
    if (education && education.length > 0) {
        // Case-insensitive partial match for each position in the array
        queryObject.education = { $in: education.map(edu => new RegExp(edu, 'i')) };
    }
    if (experience && experience.length > 0) {
        // Case-insensitive partial match for each position in the array
        queryObject.experience = { $in: experience.map(exp => new RegExp(exo, 'i')) };
    }
    if (skills && skills.length > 0) {
        // Case-insensitive partial match for each position in the array
        queryObject.skills = { $in: skills.map(skill => new RegExp(skill, 'i')) };
    }
    if (certifications && certifications.length > 0) {
        // Case-insensitive partial match for each position in the array
        queryObject.certifications = { $in: certifications.map(cer => new RegExp(cer, 'i')) };
    }
    if (phone_num && phone_num.length > 0) {
        // Case-insensitive partial match for each position in the array
        queryObject.phone_num = { $in: phone_num.map(num => new RegExp(num, 'i')) };
    }

    let result = cv.find(queryObject)

    if (sort) {
        const sortList = sort.split(',').join(' ')
        result = result.sort(sortList)
    }
    else {
        result = result.sort('personName')
    }

    if (fields) {
        const fieldList = fields.split(',').join(' ')
        result = result.select(fieldList)
    }

    const page = Number(req.query.page) || 1
    const limit = Number(req.query.limit) || 10
    const skip = (page - 1) * limit

    result = result.skip(skip).limit(limit)

    try {
        const cvs = await result;
        res.status(200).json({ cvs, nbHits: result.length });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

module.exports = {
    getAllCVs,
};
