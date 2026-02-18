const mongoogse = require('mongoose');

const connectDB = async () => {
    await mongoogse.connect('mongodb+srv://karthikeya_db_user:S7Nyc2VH8I0edWuT@nodejs.ceiyjmr.mongodb.net/HelloWorld')
}

connectDB().then(() => {
    console.log('Database connected successfully');
}).catch((err) => {
    console.log('Error connecting to database', err);
})

module.exports = mongoogse;