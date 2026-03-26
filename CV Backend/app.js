const express = require('express')
const app = express()
const connectDB = require('./db/connect');
const cv_route = require('./routes/cv');


require('dotenv').config();
const notFoundMiddleware = require('./middleware/not-found');
const errorMiddleware = require('./middleware/error-handler');


//middleware
app.use(express.json())


// routes

app.use('/api/v1/cv', cv_route);

app.use(notFoundMiddleware);
app.use(errorMiddleware);


const port = process.env.PORT || 5000;

const start = async () => {
    try {
        await connectDB(process.env.MONGO_URI);
        app.listen(port, () =>
            console.log(`Server is listening on port ${port}...`)
        );
    } catch (error) {
        console.log(error);
    }
};

start()