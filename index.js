const express = require('express');
const axios = require('axios');
const path = require('path');
const bodyParser = require('body-parser');
const rateLimit = require('express-rate-limit');
const validator = require('validator');
const sanitizeHtml = require('sanitize-html');

const app = express();

require('dotenv').config()

app.use(express.static(path.join(__dirname, 'crossFile')));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.json());

// Serve static files from the directory
app.use('/', express.static(path.join(__dirname, 'contactPage')));





///////////////////////////////////////////////////////////
// File System Access for Client Portal
///////////////////////////////////////////////////////////

const fs = require("fs").promises;

// The API_KEY must match what the client portal uses
const API_KEY = process.env.API_KEY || "your-secret-api-key";

const apiKeyAuth = (req, res, next) => {
  console.log("API Auth Check - Headers:", req.headers);
  console.log("Expected API Key:", API_KEY);
  console.log("Provided API Key:", req.headers["api-key"]);

  const providedKey = req.headers["api-key"];
  if (!providedKey || providedKey !== API_KEY) {
    console.log("API Auth Failed - Unauthorized access attempt");
    return res.status(401).json({
      success: false,
      message: "Unauthorized - Invalid or missing API key",
    });
  }

  console.log("API Auth Successful");
  next();
};

// Apply middleware to ALL API routes
app.use("/api", apiKeyAuth);


// Get project structure based on actual folder structure
app.get('/api/project-structure', async (req, res) => {
  try {
    // Define the structure based on your actual directories
    const structure = {
      'homePage': { 
        type: 'directory', 
        urlPath: '/', // URL path to access this directory
        children: {} 
      },
      'crossFile': { 
        type: 'directory', 
        urlPath: '/crossFile', 
        children: {} 
      }
    };

    // Process each directory to get their contents recursively
    for (const dirName of Object.keys(structure)) {
      try {
        console.log(`Processing directory: ${dirName}`);
        const dirPath = path.join(__dirname, dirName);
        // Pass the URL path mapping to ensure all files have correct URLs
        structure[dirName].children = await getDirectoryStructure(dirPath, "", structure[dirName].urlPath);
      } catch (err) {
        console.error(`Error processing directory ${dirName}:`, err);
        // Continue with other directories even if one fails
      }
    }

    console.log('Structure generated successfully');
    res.json({
      success: true,
      structure
    });
  } catch (error) {
    console.error('Error in project structure endpoint:', error);
    res.status(500).json({ success: false, message: error.message });
  }
});

// Get file content
app.get("/api/file-content", async (req, res) => {
  const { path: filePath } = req.query;

  try {
    console.log(`Requested file content for: ${filePath}`);

    // Validate and sanitize path
    if (!filePath || filePath.includes("..")) {
      return res.status(400).json({ success: false, message: "Invalid path" });
    }

    // Extract directory name from the path (everything before the first slash)
    let dirName, relativePath;
    if (filePath.includes("/")) {
      dirName = filePath.substring(0, filePath.indexOf("/"));
      relativePath = filePath.substring(filePath.indexOf("/") + 1);
    } else {
      dirName = filePath;
      relativePath = "";
    }

    // Validate directory name is one of your actual directories
    const directoryUrlMapping = {
      "homePage": "/",
      "crossFile": "/crossFile"
    };

    // Get the URL path for this directory
    const urlPath = directoryUrlMapping[dirName] || null;
    // Validate directory name is one of your actual directories
    if (!urlPath) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid directory" });
    }

    const fullPath = path.join(__dirname, dirName, relativePath);

    // Check if file exists
    try {
      await fs.access(fullPath);
    } catch (err) {
      return res
        .status(404)
        .json({ success: false, message: "File not found" });
    }

    // Check if it's a directory
    const fileStat = await fs.stat(fullPath);
    if (fileStat.isDirectory()) {
      return res.json({
        success: true,
        isDirectory: true,
        message: "This is a directory, not a file",
      });
    }

    // Get file extension
    const extension = path.extname(fullPath).toLowerCase().substring(1);

    // Define common binary file types
    const binaryTypes = {
      images: [
        "jpg",
        "jpeg",
        "png",
        "gif",
        "svg",
        "ico",
        "webp",
        "bmp",
        "tiff",
        "tif",
      ],
      videos: ["mp4", "webm", "ogg", "mov", "avi", "mkv", "flv", "wmv"],
      audio: ["mp3", "wav", "ogg", "flac", "aac", "m4a"],
      documents: ["pdf", "doc", "docx", "xls", "xlsx", "ppt", "pptx"],
      archives: ["zip", "rar", "tar", "gz", "7z"],
    };

    // Check if this is a binary file
    const allBinaryTypes = Object.values(binaryTypes).flat();
    if (allBinaryTypes.includes(extension)) {
      // Determine file category
      let fileCategory = "binary";

      if (binaryTypes.images.includes(extension)) fileCategory = "image";
      else if (binaryTypes.videos.includes(extension)) fileCategory = "video";
      else if (binaryTypes.audio.includes(extension)) fileCategory = "audio";
      else if (binaryTypes.documents.includes(extension))
        fileCategory = "document";
      else if (binaryTypes.archives.includes(extension))
        fileCategory = "archive";

      // Construct correct publicUrl by combining the directory URL path with the relative path
      const publicUrl = `${urlPath}/${relativePath}`;

      return res.json({
        success: true,
        content: `[Binary ${extension.toUpperCase()} file]`,
        isBinary: true,
        fileType: extension,
        fileCategory: fileCategory,
        publicUrl: publicUrl // Full path to access the file
      });
    }

    // Read text file content
    const fileContent = await fs.readFile(fullPath, "utf8");
    console.log(
      `Successfully read file content, length: ${fileContent.length}`,
    );

    res.json({
      success: true,
      content: fileContent,
      isBinary: false
    });
  } catch (error) {
    console.error("Error getting file content:", error);
    res.status(500).json({
      success: false,
      message: "Server error getting file content",
      error: error.message,
    });
  }
});

// File preview endpoint
app.get("/api/file-preview/:filePath(*)", async (req, res) => {
  if (!req.session.userId) {
    return res.status(401).json({
      success: false,
      message: "Not authenticated",
    });
  }

  try {
    const filePath = req.params.filePath;

    // Get user to find website URL
    const user = await User.findById(req.session.userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // Use the websiteUrl from the user document
    const websiteUrl = user.websiteUrl;
    if (!websiteUrl) {
      return res.status(400).json({
        success: false,
        message: "No website URL configured for this user",
      });
    }

    // Construct preview URL on client website - corrected for root-level files
    const previewUrl = `${websiteUrl}/api/file-preview/${filePath}`;
    console.log("Making preview request to:", previewUrl);

    // Make API call to get file binary content
    const fetch = (await import("node-fetch")).default;
    const previewResponse = await fetch(previewUrl, {
      method: "GET",
      headers: {
        "API-Key": process.env.API_KEY || "your-secret-api-key",
      },
    });

    if (!previewResponse.ok) {
      console.error(
        "Error from API:",
        previewResponse.status,
        previewResponse.statusText,
      );
      return res
        .status(previewResponse.status)
        .send("File preview not available");
    }

    // Get content type from the API response
    const contentType = previewResponse.headers.get("content-type");
    if (contentType) {
      res.setHeader("Content-Type", contentType);
    }

    // Stream the binary data from the API to the client
    previewResponse.body.pipe(res);
  } catch (error) {
    console.error("File preview error:", error);
    res.status(500).send("Error retrieving file preview");
  }
});




/**
 * Recursively gets the directory structure
 * @param {string} dirPath - The directory path to scan
 * @param {string} basePath - The base path for relative references
 * @param {string} urlBasePath - The base URL path for constructing public URLs
 * @returns {Object} - Directory structure object
 */
async function getDirectoryStructure(dirPath, basePath = "", urlBasePath = "") {
  const structure = {};

  // Read directory contents
  let items;
  try {
    items = await fs.readdir(dirPath);
  } catch (error) {
    console.error(`Error reading directory ${dirPath}:`, error);
    return structure; // Return empty structure if we can't read the directory
  }

  // Process each item
  for (const item of items) {
    const itemPath = path.join(dirPath, item);
    let itemStat;

    try {
      itemStat = await fs.stat(itemPath);
    } catch (error) {
      console.error(`Error getting stats for ${itemPath}:`, error);
      continue; // Skip this item if we can't get stats
    }

    const relativePath = path.join(basePath, item);

    // Construct public URL for this item
    const publicUrl = urlBasePath === '/' 
      ? `/${item}` 
      : `${urlBasePath}/${item}`;

    if (itemStat.isDirectory()) {
      // It's a directory - process recursively
      structure[item] = {
        type: "directory",
        children: await getDirectoryStructure(itemPath, relativePath, publicUrl),
      };
    } else {
      // It's a file - store type, extension, and public URL
      const extension = path.extname(item).substring(1).toLowerCase();
      structure[item] = {
        type: "file",
        extension: extension,
        publicUrl: publicUrl // Add public URL for direct access
      };
    }
  }

  return structure;
}




// Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});