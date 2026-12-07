
require("dotenv").config();

const express = require("express");
const { connectDB } = require("./config/db");
const fileRoutes = require("./routes/fileRoutes");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Home route
app.get("/", (req, res) => {
    res.status(200).json({
        message: "Syntecxhub File Uploader API is Running!"
    });
});

// File routes
app.use("/api/files", fileRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
    if (err instanceof require("multer").MulterError) {
        return res.status(400).json({
            message: "File upload error",
            error: err.message
        });
    }

    res.status(400).json({
        message: err.message || "Something went wrong"
    });
});

// Start server after database connection
const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();
