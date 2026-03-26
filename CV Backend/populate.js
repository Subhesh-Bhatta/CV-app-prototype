require('dotenv').config()

const connectDB = require('./db/connect')
const cv = require('./models/cv_schema')

const jsonData = require('./cvData.json')

const start = async () => {
    try {
        await connectDB(process.env.MONGO_URI)
        await cv.deleteMany()
        await cv.create(jsonData)
        console.log('Success!!!!')
        process.exit(0)
    } catch (error) {
        console.log(error)
        process.exit(1)
    }
}

start()