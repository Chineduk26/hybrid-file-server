const express = require("express");

const router = express.Router();

const upload =
  require("../middleware/uploadMiddleware");

const {
  uploadFile,
  getFiles,
  downloadFile,
  deleteFile
} = require("../controller/fileController");

router.get("/", getFiles);

router.post(
  "/upload",
  upload.single("file"),
  uploadFile
);

router.get(
  "/download/:id",
  downloadFile
);

router.delete(
  "/:id",
  deleteFile
);

module.exports = router;