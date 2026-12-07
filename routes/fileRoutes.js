
const express = require("express");
const router = express.Router();

const upload = require("../middleware/upload");

const {
    uploadFiles,
    getAllFiles,
    getFileById,
    downloadFile,
    deleteFile
} = require("../controllers/fileControllers");

// 1. Upload single or multiple files
router.post(
    "/upload",
    upload.array("files", 10),
    uploadFiles
);

// 2. Get all uploaded files
router.get("/", getAllFiles);

// 3. Get file details by ID
router.get("/:id", getFileById);

// 4. Download file by ID
router.get("/:id/download", downloadFile);

// 5. Delete file by ID
router.delete("/:id", deleteFile);

module.exports = router;
