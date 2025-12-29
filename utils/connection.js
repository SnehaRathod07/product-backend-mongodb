const mongoose = require('mongoose')

const connectDB = async () => {
    try {
        await mongoose.connect('mongodb+srv://sneharathod452_db_user:Sneha%40123@cluster0.pmyhgf2.mongodb.net/?appName=Cluster0')
        console.log('Database connected !!')
    } catch (error) {
        console.log(error)
        console.log('Failed to connect !!')
    }
}

module.exports = connectDB