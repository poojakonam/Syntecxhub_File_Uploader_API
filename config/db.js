
const mongoose = require("mongoose");
const { GridFSBucket } = require("mongodb");

let gridfsBucket;

const connectDB = async () => {
    try {
        const connection = await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB Connected Successfully!");

        gridfsBucket = new GridFSBucket(connection.connection.db, {
            bucketName: "uploads"
        });

        console.log("GridFS Bucket Initialized!");
    } catch (error) {
        console.error("MongoDB Connection Error:", error.message);
        process.exit(1);
    }
};

const getGridFSBucket = () => {
    if (!gridfsBucket) {
        throw new Error("GridFS is not initialized");
    }

    return gridfsBucket;
};

module.exports = { connectDB, getGridFSBucket };
