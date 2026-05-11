const path = require("path");
const fs = require("fs");

const { File } = require("../model");

exports.uploadFile = async (req, res) => {

  try {

    if (!req.file) {
      return res.status(400).json({
        message: "No file uploaded"
      });
    }

    const newFile = await File.create({

      filename: req.file.filename,

      originalName: req.file.originalname,

      mimeType: req.file.mimetype,

      size: req.file.size

    });

    res.status(201).json({
      message: "File uploaded",
      file: newFile
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      message: "Upload failed"
    });
  }
};

exports.getFiles = async (req, res) => {

  try {

    const files = await File.findAll({
      order: [["createdAt", "DESC"]]
    });

    res.json(files);

  } catch (error) {

    res.status(500).json({
      message: "Failed to fetch files"
    });
  }
};

exports.downloadFile = async (req, res) => {

  try {

    const file = await File.findByPk(req.params.id);

    if (!file) {
      return res.status(404).json({
        message: "File not found"
      });
    }

    const filePath = path.join(
      __dirname,
      "..",
      "uploads",
      file.filename
    );

    res.download(filePath, file.originalName);

  } catch (error) {

    res.status(500).json({
      message: "Download failed"
    });
  }
};

exports.deleteFile = async (req, res) => {

  try {

    const file = await File.findByPk(req.params.id);

    if (!file) {
      return res.status(404).json({
        message: "File not found"
      });
    }

    const filePath = path.join(
      __dirname,
      "..",
      "uploads",
      file.filename
    );

    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    await file.destroy();

    res.json({
      message: "File deleted"
    });

  } catch (error) {

    res.status(500).json({
      message: "Delete failed"
    });
  }
};