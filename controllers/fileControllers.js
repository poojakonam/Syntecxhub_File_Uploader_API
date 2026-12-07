
const mongoose = require("mongoose");
const File = require("../models/file");
const { getGridFSBucket } = require("../config/db");

// Save file into MongoDB GridFS
const saveToGridFS = (file) => {
    return new Promise((resolve, reject) => {
        const bucket = getGridFSBucket();

        const uploadStream = bucket.openUploadStream(
            file.originalname,
            {
                contentType: file.mimetype,
                metadata: {
                    originalName: file.originalname
                }
            }
        );

        uploadStream.on("error", reject);

        uploadStream.on("finish", () => {
            resolve(uploadStream);
        });

        uploadStream.end(file.buffer);
    });
};

// 1. Upload Single or Multiple Files
exports.uploadFiles = async (req, res) => {
    const uploadedIds = [];

    try {
        if (!req.files || req.files.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Please select at least one file"
            });
        }

        const uploadedFiles = [];

        for (const file of req.files) {
            const gridFile = await saveToGridFS(file);

            uploadedIds.push(gridFile.id);

            const savedFile = await File.create({
                filename: file.originalname,
                contentType: file.mimetype,
                size: file.size,
                gridfsId: gridFile.id
            });

            uploadedFiles.push(savedFile);
        }

        return res.status(201).json({
            success: true,
            message: "File(s) uploaded successfully",
            count: uploadedFiles.length,
            files: uploadedFiles
        });

    } catch (error) {
        const bucket = getGridFSBucket();

        // Remove partially uploaded files after failure
        await Promise.all(
            uploadedIds.map(id =>
                bucket.delete(id).catch(() => { })
            )
        );

        return res.status(500).json({
            success: false,
            message: "File upload failed",
            error: error.message
        });
    }
};

// 2. Get All Uploaded Files
exports.getAllFiles = async (req, res) => {
    try {
        const files = await File.find()
            .sort({ uploadDate: -1 });

        return res.status(200).json({
            success: true,
            count: files.length,
            files
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// 3. Get File Details By ID
exports.getFileById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid file ID"
            });
        }

        const file = await File.findById(id);

        if (!file) {
            return res.status(404).json({
                success: false,
                message: "File not found"
            });
        }

        return res.status(200).json({
            success: true,
            file
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// 4. Download File
exports.downloadFile = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid file ID"
            });
        }

        const file = await File.findById(id);

        if (!file) {
            return res.status(404).json({
                success: false,
                message: "File not found"
            });
        }

        const bucket = getGridFSBucket();

        const downloadStream = bucket.openDownloadStream(
            file.gridfsId
        );

        res.setHeader("Content-Type", file.contentType);
        res.setHeader(
            "Content-Disposition",
            `attachment; filename="${encodeURIComponent(file.filename)}"`
        );

        downloadStream.on("error", (error) => {
            if (!res.headersSent) {
                res.status(404).json({
                    success: false,
                    message: "Stored file not found"
                });
            } else {
                res.destroy(error);
            }
        });

        downloadStream.pipe(res);

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// 5. Delete File
exports.deleteFile = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid file ID"
            });
        }

        const file = await File.findById(id);

        if (!file) {
            return res.status(404).json({
                success: false,
                message: "File not found"
            });
        }

        const bucket = getGridFSBucket();

        await bucket.delete(file.gridfsId);

        await File.findByIdAndDelete(id);

        return res.status(200).json({
            success: true,
            message: "File deleted successfully"
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
