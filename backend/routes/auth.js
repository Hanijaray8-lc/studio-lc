const express = require("express");
const router = express.Router();
const Client = require("../models/client");
const multer = require("multer");
const { storage } = require("../cloudinaryConfig");
const upload = multer({ storage });

// Helper to generate next client ID
async function getNextClientId() {
  const lastClient = await Client.findOne().sort({ clientId: -1 });
  if (!lastClient) return "001";
  const nextId = String(parseInt(lastClient.clientId, 10) + 1).padStart(3, "0");
  return nextId;
}

router.post("/", async (req, res) => {
  try {
    const clientId = await getNextClientId();
    const client = new Client({ ...req.body, clientId });
    await client.save();
    res.status(201).json(client);
  } catch (err) {
    res.status(500).json({ error: "Failed to add client" });
  }
});

// Get all clients
router.get("/", async (req, res) => {
  try {
    const client = await Client.find();
    res.json(client);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch clients" });
  }
});

// Update a client
router.put("/:id", async (req, res) => {
  try {
    const updatedClient = await Client.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updatedClient);
  } catch (err) {
    res.status(500).json({ error: "Failed to update client" });
  }
});

router.get("/:id/studio-images", async (req, res) => {
  try {
    const client = await Client.findById(req.params.id);
    if (!client) return res.status(404).json({ error: "Client not found" });
    res.json({ studioImages: client.studioImages || [] });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch studio images" });
  }
});

router.put("/:id/studio-images", async (req, res) => {
  try {
    const client = await Client.findByIdAndUpdate(
      req.params.id,
      { studioImages: req.body.studioImages },
      { new: true }
    );
    if (!client) return res.status(404).json({ error: "Client not found" });
    res.json({ studioImages: client.studioImages });
  } catch (err) {
    res.status(500).json({ error: "Failed to update studio images" });
  }
});



router.get("/:id/studio-description", async (req, res) => {
  const client = await Client.findById(req.params.id);
  if (!client) return res.status(404).json({ error: "Client not found" });
  res.json({ studioDescription: client.studioDescription || "" });
});

router.put("/:id/studio-description", async (req, res) => {
  const client = await Client.findByIdAndUpdate(
    req.params.id,
    { studioDescription: req.body.studioDescription },
    { new: true }
  );
  if (!client) return res.status(404).json({ error: "Client not found" });
  res.json({ studioDescription: client.studioDescription });
});

router.get("/:id/services", async (req, res) => {
  try {
    const client = await Client.findById(req.params.id);
    if (!client) return res.status(404).json({ error: "Client not found" });
    res.json({ services: client.services || [] });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch services" });
  }
});

router.put("/:id/services", async (req, res) => {
  try {
    const client = await Client.findByIdAndUpdate(
      req.params.id,
      { services: req.body.services },
      { new: true }
    );
    if (!client) return res.status(404).json({ error: "Client not found" });
    res.json({ services: client.services });
  } catch (err) {
    res.status(500).json({ error: "Failed to update services" });
  }
});

router.get("/:id/album-description", async (req, res) => {
  try {
    const client = await Client.findById(req.params.id);
    if (!client) return res.status(404).json({ error: "Client not found" });
    res.json({ albumDescription: client.albumDescription || "" });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch album description" });
  }
});

router.put("/:id/album-description", async (req, res) => {
  try {
    const client = await Client.findByIdAndUpdate(
      req.params.id,
      { albumDescription: req.body.albumDescription },
      { new: true }
    );
    if (!client) return res.status(404).json({ error: "Client not found" });
    res.json({ albumDescription: client.albumDescription });
  } catch (err) {
    res.status(500).json({ error: "Failed to update album description" });
  }
});
router.get("/:id/albums", async (req, res) => {
  try {
    const client = await Client.findById(req.params.id);
    if (!client) return res.status(404).json({ error: "Client not found" });
    res.json({ albums: client.albums || [] });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch albums" });
  }
});

router.put("/:id/albums", async (req, res) => {
  try {
    const client = await Client.findByIdAndUpdate(
      req.params.id,
      { albums: req.body.albums },
      { new: true }
    );
    if (!client) return res.status(404).json({ error: "Client not found" });
    res.json({ albums: client.albums });
  } catch (err) {
    res.status(500).json({ error: "Failed to update albums" });
  }
});




// GET all footer fields
router.get("/:id/footers", async (req, res) => {
  try {
    const client = await Client.findById(req.params.id);
    if (!client) return res.status(404).json({ error: "Client not found" });
    res.json({ footers: client.footers || {} });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch footers" });
  }
});

// PUT update all footer fields
router.put("/:id/footers", async (req, res) => {
  try {
    const client = await Client.findByIdAndUpdate(
      req.params.id,
      { footers: req.body.footers },
      { new: true }
    );
    if (!client) return res.status(404).json({ error: "Client not found" });
    res.json({ footers: client.footers });
  } catch (err) {
    res.status(500).json({ error: "Failed to update footers" });
  }
});

// GET frames
router.get("/:id/frames", async (req, res) => {
  try {
    const client = await Client.findById(req.params.id);
    if (!client) return res.status(404).json({ error: "Client not found" });
    res.json({ frames: client.frames || [] });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch frames" });
  }
});

// PUT frames
router.put("/:id/frames", async (req, res) => {
  try {
    const client = await Client.findByIdAndUpdate(
      req.params.id,
      { frames: req.body.frames },
      { new: true }
    );
    if (!client) return res.status(404).json({ error: "Client not found" });
    res.json({ frames: client.frames });
  } catch (err) {
    res.status(500).json({ error: "Failed to update frames" });
  }
});

// GET prices
router.get("/:id/prices", async (req, res) => {
  try {
    const client = await Client.findById(req.params.id);
    if (!client) return res.status(404).json({ error: "Client not found" });
    res.json({ prices: client.prices || [] });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch prices" });
  }
});

// PUT prices
router.put("/:id/prices", async (req, res) => {
  try {
    const client = await Client.findByIdAndUpdate(
      req.params.id,
      { prices: req.body.prices },
      { new: true }
    );
    if (!client) return res.status(404).json({ error: "Client not found" });
    res.json({ prices: client.prices });
  } catch (err) {
    res.status(500).json({ error: "Failed to update prices" });
  }
});

// GET AboutPage content
router.get("/:id/about-page", async (req, res) => {
  try {
    const client = await Client.findById(req.params.id);
    if (!client) return res.status(404).json({ error: "Client not found" });
    res.json({ aboutPage: client.aboutPage || {} });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch AboutPage content" });
  }
});

// PUT AboutPage content
router.put("/:id/about-page", async (req, res) => {
  try {
    const client = await Client.findByIdAndUpdate(
      req.params.id,
      { aboutPage: req.body.aboutPage },
      { new: true }
    );
    if (!client) return res.status(404).json({ error: "Client not found" });
    res.json({ aboutPage: client.aboutPage });
  } catch (err) {
    res.status(500).json({ error: "Failed to update AboutPage content" });
  }
});

// Get contact page content
router.get("/:id/contact-page", async (req, res) => {
  try {
    const client = await Client.findById(req.params.id);
    if (!client) return res.status(404).json({ error: "Client not found" });
    res.json({ contactPage: client.contactPage || {} });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch contact page" });
  }
});

// Update contact page content
router.put("/:id/contact-page", async (req, res) => {
  try {
    const client = await Client.findByIdAndUpdate(
      req.params.id,
      { contactPage: req.body.contactPage },
      { new: true }
    );
    if (!client) return res.status(404).json({ error: "Client not found" });
    res.json({ contactPage: client.contactPage });
  } catch (err) {
    res.status(500).json({ error: "Failed to update contact page" });
  }
});

// Add message to client
router.post("/:id/contact-message", async (req, res) => {
  try {
    const client = await Client.findById(req.params.id);
    if (!client) return res.status(404).json({ error: "Client not found" });
    client.messages.push(req.body);
    await client.save();
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: "Failed to save message" });
  }
});


// GET all users for a client
router.get("/:id/users", async (req, res) => {
  try {
    const client = await Client.findById(req.params.id);
    if (!client) return res.status(404).json({ error: "Client not found" });

    // For each user, add originalImages and selectedCopyImages arrays
    const users = (client.users || []).map(user => {
      const images = user.images || [];
      return {
        ...user.toObject(),
        originalImages: images.filter(img => img.folder === "Original Photos"),
        selectedCopyImages: images.filter(img => img.folder === (user.event ? `${user.event} Copy` : "Event Copy")),
      };
    });

    res.json(users);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch users" });
  }
});

router.post("/:id/users", async (req, res) => {
  try {
    const client = await Client.findById(req.params.id);
    if (!client) return res.status(404).json({ error: "Client not found" });
    client.users.push(req.body);
    await client.save();
    res.json(client.users[client.users.length - 1]);
  } catch (err) {
    res.status(500).json({ error: "Failed to add user" });
  }
});

// Get a user by _id from a client's users array
router.get("/:clientId/users/:userId", async (req, res) => {
  try {
    const client = await Client.findById(req.params.clientId);
    if (!client) return res.status(404).json({ error: "Client not found" });
    const user = client.users.id(req.params.userId);
    if (!user) return res.status(404).json({ error: "User not found" });

    const images = user.images || [];
    const originalImages = images.filter(img => img.folder === "Original Photos");
    const selectedCopyImages = images.filter(img => img.folder === (user.event ? `${user.event} Copy` : "Event Copy"));

    res.json({
      ...user.toObject(),
      originalImages,
      selectedCopyImages,
    });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch user" });
  }
});

// Add a folder to a user inside a client
router.post("/:clientId/users/:userId/folders", async (req, res) => {
  try {
    const client = await Client.findById(req.params.clientId);
    if (!client) return res.status(404).json({ error: "Client not found" });
    const user = client.users.id(req.params.userId);
    if (!user) return res.status(404).json({ error: "User not found" });
    if (!user.folders) user.folders = [];
    user.folders.push(req.body.folderName);
    await client.save();
    res.json(user.folders);
  } catch (err) {
    res.status(500).json({ error: "Failed to add folder" });
  }
});

// GET images for a user's folder
router.get("/:clientId/users/:userId/images", async (req, res) => {
  try {
    const client = await Client.findById(req.params.clientId);
    if (!client) return res.status(404).json({ error: "Client not found" });
    const user = client.users.id(req.params.userId);
    if (!user) return res.status(404).json({ error: "User not found" });
    const folder = req.query.folder;
    // If you store images as: user.images = [{ folder, src }]
    const images = (user.images || []).filter(img => img.folder === folder);
    res.json(images);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch images" });
  }
});

// POST image to a user's folder
router.post("/:clientId/users/:userId/images", upload.single("image"), async (req, res) => {
  try {
    const client = await Client.findById(req.params.clientId);
    if (!client) return res.status(404).json({ error: "Client not found" });
    const user = client.users.id(req.params.userId);
    if (!user) return res.status(404).json({ error: "User not found" });
    if (!user.images) user.images = [];
    // Cloudinary stores the image and returns the URL in req.file.path
    user.images.push({
      folder: req.body.folder,
      src: req.file.path, // Cloudinary URL
      copy: false
    });
    await client.save();
    const images = user.images.filter(img => img.folder === req.body.folder);
    res.json(images);
  } catch (err) {
    res.status(500).json({ error: "Failed to add image" });
  }
});

// DELETE image by index in a user's folder
router.delete("/:clientId/users/:userId/images/:idx", async (req, res) => {
  try {
    const client = await Client.findById(req.params.clientId);
    if (!client) return res.status(404).json({ error: "Client not found" });
    const user = client.users.id(req.params.userId);
    if (!user) return res.status(404).json({ error: "User not found" });
    const folder = req.query.folder;
    const idx = parseInt(req.params.idx, 10);
    const images = user.images.filter(img => img.folder === folder);
    if (images[idx]) {
      // Remove from user.images
      const globalIdx = user.images.findIndex(
        img => img.folder === folder && img.src === images[idx].src
      );
      if (globalIdx !== -1) user.images.splice(globalIdx, 1);
      await client.save();
    }
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete image" });
  }
});

// Example Express route
router.get('/api/clients/:clientMongoId/messages', async (req, res) => {
  const { clientMongoId } = req.params;
  // Find client by ID and return messages
  const client = await Client.findById(clientMongoId);
  if (!client) return res.status(404).json({ messages: [] });
  res.json({ messages: client.messages || [] });
});

// GET a client (studio) by MongoDB _id
router.get("/:id", async (req, res) => {
  try {
    const client = await Client.findById(req.params.id);
    if (!client) return res.status(404).json({ error: "Client not found" });
    res.json(client);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch client" });
  }
});

router.post("/login", async (req, res) => {
  const { studioName, username, password } = req.body;
  const studio = await Client.findOne({
    studio: { $regex: `^${studioName.trim()}$`, $options: "i" }
  });
  if (!studio) return res.status(404).json({ error: "Studio not found" });

  const user = (studio.users || []).find(
    (u) => u.username === username && u.password === password
  );
  if (!user) return res.status(401).json({ error: "Invalid username or password" });

  res.json({
    studioId: studio._id,
    studioName: studio.studio,
    userId: user._id,
    username: user.username,
    mobile: user.mobile // <-- add this line
  });
});

//edit username password and mobile for a user
router.put("/:clientMongoId/users/:userId", async (req, res) => {
  try {
    const client = await Client.findById(req.params.clientMongoId);
    if (!client) return res.status(404).json({ error: "Client not found" });
    const user = client.users.id(req.params.userId);
    if (!user) return res.status(404).json({ error: "User not found" });

    ["username", "password", "mobile"].forEach(field => {
      if (req.body[field] !== undefined) user[field] = req.body[field];
    });

    await client.save();
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: "Failed to update user" });
  }
});

// GET /api/clients/:clientMongoId/users/:userId/images?folder=Original Photos
router.get("/api/clients/:clientMongoId/users/:userId/images", async (req, res) => {
  try {
    const client = await Client.findById(req.params.clientMongoId);
    if (!client) return res.status(404).json({ images: [] });
    const user = client.users.id(req.params.userId);
    if (!user) return res.status(404).json({ images: [] });
    const folder = req.query.folder;
    const images = (user.images || []).filter(img => img.folder === folder);
    res.json({ images });
  } catch (err) {
    res.status(500).json({ images: [] });
  }
});

// POST /:clientId/users/:userId/images
router.post("/:clientId/users/:userId/images", async (req, res) => {
  try {
    const client = await Client.findById(req.params.clientId);
    if (!client) return res.status(404).json({ error: "Client not found" });
    const user = client.users.id(req.params.userId);
    if (!user) return res.status(404).json({ error: "User not found" });
    if (!user.images) user.images = [];
    user.images.push({
      folder: req.body.folder, // e.g. "Original Photos"
      src: req.body.image,
      copy: false // original image
    });
    await client.save();
    const images = user.images.filter(img => img.folder === req.body.folder);
    res.json(images);
  } catch (err) {
    res.status(500).json({ error: "Failed to add image" });
  }
});

// POST /api/clients/:clientMongoId/users/:userId/copy-images
router.post("/:clientMongoId/users/:userId/copy-images", async (req, res) => {
  const { srcs, toFolder } = req.body;
  try {
    const client = await Client.findById(req.params.clientMongoId);
    if (!client) return res.status(404).json({ success: false });
    const user = client.users.id(req.params.userId);
    if (!user) return res.status(404).json({ success: false });

    const imagesToCopy = user.images.filter(img => srcs.includes(img.src));
    imagesToCopy.forEach(img => {
      // Prevent duplicate src in target folder
      if (!user.images.some(i => i.src === img.src && i.folder === toFolder)) {
        user.images.push({
          src: img.src, // Cloudinary URL
          folder: toFolder, // event + " Copy"
          copy: true // <-- Mark as copy
        });
      }
    });
    await client.save();
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false });
  }
});

//DELETE copy images by user in copy folder
router.delete("/:clientMongoId/users/:userId/images", async (req, res) => {
  const { src, folder } = req.body;
  try {
    const client = await Client.findById(req.params.clientMongoId);
    if (!client) return res.status(404).json({ success: false });
    const user = client.users.id(req.params.userId);
    if (!user) return res.status(404).json({ success: false });

    user.images = user.images.filter(img => !(img.src === src && img.folder === folder));
    await client.save();
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false });
  }
});


  /// Get albumselected for a user
router.get("/:clientMongoId/users/:userId", async (req, res) => {
  try {
    const client = await Client.findById(req.params.clientMongoId);
    if (!client) return res.status(404).json({ error: "Client not found" });
    const user = client.users.id(req.params.userId);
    if (!user) return res.status(404).json({ error: "User not found" });
    res.json({ albumselected: user.albumselected || [] });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch user albumselected" });
  }
});

// Update albumselected for a user
router.put("/:clientMongoId/users/:userId/albumselected", async (req, res) => {
  try {
    const client = await Client.findById(req.params.clientMongoId);
    if (!client) return res.status(404).json({ error: "Client not found" });
    const user = client.users.id(req.params.userId);
    if (!user) return res.status(404).json({ error: "User not found" });
    user.albumselected = req.body.albumselected || [];
    await client.save();
    res.json({ albumselected: user.albumselected });
  } catch (err) {
    res.status(500).json({ error: "Failed to update user albumselected" });
  }
});

// Get frameselected for a user
router.get("/:clientMongoId/users/:userId/frameselected", async (req, res) => {
  try {
    const client = await Client.findById(req.params.clientMongoId);
    if (!client) return res.status(404).json({ error: "Client not found" });
    const user = client.users.id(req.params.userId);
    if (!user) return res.status(404).json({ error: "User not found" });
    res.json({ frameselected: user.frameselected || [] });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch user frameselected" });
  }
});

// Update frameselected for a user
router.put("/:clientMongoId/users/:userId/frameselected", async (req, res) => {
  try {
    const client = await Client.findById(req.params.clientMongoId);
    if (!client) return res.status(404).json({ error: "Client not found" });
    const user = client.users.id(req.params.userId);
    if (!user) return res.status(404).json({ error: "User not found" });
    user.frameselected = req.body.frameselected || [];
    await client.save();
    res.json({ frameselected: user.frameselected });
  } catch (err) {
    res.status(500).json({ error: "Failed to update user frameselected" });
  }
});

router.post("/:clientMongoId/users/:userId/contact-message", async (req, res) => {
  try {
    const client = await Client.findById(req.params.clientMongoId);
    if (!client) return res.status(404).json({ error: "Client not found" });
    const user = client.users.id(req.params.userId);
    if (!user) return res.status(404).json({ error: "User not found" });

    if (!user.messages) user.messages = [];
    user.messages.push({
      name: req.body.name,
      email: req.body.email,
      message: req.body.message,
      date: new Date()
    });
    await client.save();
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: "Failed to save message" });
  }


});

module.exports = router;
