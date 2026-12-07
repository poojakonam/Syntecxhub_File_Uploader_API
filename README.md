# Syntecxhub File Uploader API

## Project Description
The Syntecxhub File Uploader API is a backend application developed using Node.js, Express.js, and MongoDB GridFS. It allows users to upload, store, retrieve, download, and delete files.

## Technologies Used
- Node.js
- Express.js
- MongoDB
- MongoDB GridFS
- Multer
- Postman

## Features
- Upload single files
- Upload multiple files
- Store files using MongoDB GridFS
- Get all uploaded files
- Get file details by ID
- Download files by ID
- Delete files by ID
- Handle invalid file IDs
- Handle file upload errors

## Project Structure
```text
Syntecxhub_File_Uploader/
│
├── config/
├── controllers/
├── middleware/
├── models/
├── routes/
├── .env
├── .gitignore
├── package.json
├── package-lock.json
└── server.js
```

## Installation

1. Clone the repository:
```bash
git clone https://github.com/poojakonam/Syntecxhub_File_Uploader_API.git
```

2. Navigate to the project folder:
```bash
cd Syntecxhub_File_Uploader
```

3. Install dependencies:
```bash
npm install
```

4. Configure the `.env` file with your MongoDB connection string and port.

5. Start the server:
```bash
npm start
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/files/upload` | Upload files |
| GET | `/api/files` | Get all files |
| GET | `/api/files/:id` | Get file by ID |
| GET | `/api/files/:id/download` | Download file |
| DELETE | `/api/files/:id` | Delete file |

## API Testing
All API endpoints were tested using Postman.

- Successful file upload
- Multiple file upload
- File retrieval
- File download
- File deletion
- Invalid file ID validation
- File not found handling
- Empty file upload validation

## Internship
**Organization:** Syntecxhub  
**Project:** File Uploader API

## Author
Konam Pooja
