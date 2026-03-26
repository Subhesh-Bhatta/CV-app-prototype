const express = require('express')
const router = express.Router()

const {
    getAllCVs,
} = require('../controllers/cv')

router.route('/').get(getAllCVs)

module.exports = router
