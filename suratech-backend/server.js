// =================================================================
//                      MOBILE HUB - BACKEND SERVER
// =================================================================

// ------------------- IMPORTS -------------------
const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const multer = require('multer');
const path = require('path');

// ------------------- APP CONFIGURATION -------------------
const app = express();
const port = 8800;
const JWT_SECRET = 'your_super_secret_key_for_jwt_mobile_hub';

// ------------------- MIDDLEWARE -------------------
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// ------------------- DATABASE CONNECTION -------------------
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'mobile_hub_db'
});

db.connect((err) => {
  if (err) {
    console.error('Error connecting to MySQL database:', err);
    return;
  }
  console.log('Successfully connected to mobile_hub_db.');
});

// ------------------- MULTER CONFIGURATION -------------------
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage });

// ------------------- AUTHENTICATION MIDDLEWARE -------------------
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    if (token == null) return res.sendStatus(401);

    jwt.verify(token, JWT_SECRET, (err, user) => {
        if (err) return res.sendStatus(403);
        req.user = user;
        next();
    });
};

const authenticateAdmin = (req, res, next) => {
    if (req.user.role !== 'admin') {
        return res.status(403).json({ message: "Access denied. Admins only." });
    }
    next();
};


// =================================================================
//                         API ENDPOINTS
// =================================================================

// ... (Your existing auth, mobile, and other endpoints are here) ...
// POST /api/register
app.post('/api/register', async (req, res) => {
    const { username, email, password } = req.body;
    if (!username || !email || !password) return res.status(400).json({ message: "All fields are required." });
    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        const q = "INSERT INTO users (username, email, password) VALUES (?, ?, ?)";
        db.query(q, [username, email, hashedPassword], (err, data) => {
            if (err) {
                if (err.code === 'ER_DUP_ENTRY') return res.status(409).json({ message: "Username or email already exists." });
                return res.status(500).json(err);
            }
            return res.status(201).json({ message: "User registered successfully." });
        });
    } catch (error) {
        return res.status(500).json({ message: "Server error." });
    }
});

// POST /api/login
app.post('/api/login', (req, res) => {
    const { email, password } = req.body;
    const q = "SELECT * FROM users WHERE email = ?";
    db.query(q, [email], async (err, data) => {
        if (err) return res.status(500).json(err);
        if (data.length === 0) return res.status(404).json({ message: "Invalid credentials." });
        const user = data[0];
        const isPasswordCorrect = await bcrypt.compare(password, user.password);
        if (!isPasswordCorrect) return res.status(400).json({ message: "Invalid credentials." });
        const tokenPayload = { id: user.user_id, username: user.username, role: user.role };
        const accessToken = jwt.sign(tokenPayload, JWT_SECRET, { expiresIn: '24h' });
        res.status(200).json({ accessToken, user: tokenPayload });
    });
});

// POST /api/upload
app.post('/api/upload', authenticateToken, upload.single('image'), (req, res) => {
    if (!req.file) return res.status(400).json({ message: "No file uploaded." });
    res.status(200).json({ imageUrl: `/uploads/${req.file.filename}` });
});

// POST /api/mobile
app.post('/api/mobile', authenticateToken, (req, res) => {
    const { brand, model, storage_gb, description, price, image_url } = req.body;
    const userId = req.user.id;
    const q = "INSERT INTO mobile (brand, model, storage_gb, description, price, image_url, user_id) VALUES (?, ?, ?, ?, ?, ?, ?)";
    const values = [brand, model, storage_gb, description, price, image_url, userId];
    db.query(q, values, (err, data) => {
        if (err) return res.status(500).json(err);
        return res.status(201).json({ message: "Mobile listing created successfully." });
    });
});

// GET /api/mobile (Get all available phones)
app.get('/api/mobile', (req, res) => {
    const q = "SELECT m.*, u.username as seller_username FROM mobile m JOIN users u ON m.user_id = u.user_id WHERE m.is_sold = FALSE ORDER BY m.created_at DESC";
    db.query(q, (err, data) => {
        if (err) return res.status(500).json(err);
        return res.status(200).json(data);
    });
});

// GET /api/mobile/my-listings
app.get('/api/mobile/my-listings', authenticateToken, (req, res) => {
    const userId = req.user.id;
    const q = "SELECT * FROM mobile WHERE user_id = ? ORDER BY created_at DESC";
    db.query(q, [userId], (err, data) => {
        if (err) return res.status(500).json(err);
        return res.status(200).json(data);
    });
});

// GET /api/mobile/:id
app.get('/api/mobile/:id', (req, res) => {
    const mobileId = req.params.id;
    const q = "SELECT m.*, u.username as seller_username FROM mobile m JOIN users u ON m.user_id = u.user_id WHERE m.mobile_id = ?";
    db.query(q, [mobileId], (err, data) => {
        if (err) return res.status(500).json(err);
        if (data.length === 0) return res.status(404).json({ message: "Listing not found." });
        return res.status(200).json(data[0]);
    });
});

// PUT /api/mobile/:id
app.put('/api/mobile/:id', authenticateToken, (req, res) => {
    const mobileId = req.params.id;
    const userId = req.user.id;
    const { brand, model, storage_gb, description, price, image_url } = req.body;
    db.query("SELECT user_id FROM mobile WHERE mobile_id = ?", [mobileId], (err, results) => {
        if (err || results.length === 0 || results[0].user_id !== userId) return res.status(403).json({ message: "Authorization failed." });
        const q = "UPDATE mobile SET brand = ?, model = ?, storage_gb = ?, description = ?, price = ?, image_url = ? WHERE mobile_id = ?";
        const values = [brand, model, storage_gb, description, price, image_url, mobileId];
        db.query(q, values, (err, data) => {
            if (err) return res.status(500).json(err);
            return res.status(200).json({ message: "Listing updated successfully." });
        });
    });
});

// DELETE /api/mobile/:id
app.delete('/api/mobile/:id', authenticateToken, (req, res) => {
    const mobileId = req.params.id;
    const userId = req.user.id;
    db.query("SELECT user_id FROM mobile WHERE mobile_id = ?", [mobileId], (err, results) => {
        if (err || results.length === 0 || results[0].user_id !== userId) return res.status(403).json({ message: "Authorization failed." });
        const q = "DELETE FROM mobile WHERE mobile_id = ?";
        db.query(q, [mobileId], (err, data) => {
            if (err) return res.status(500).json(err);
            return res.status(200).json({ message: "Listing deleted successfully." });
        });
    });
});

// POST /api/orders
app.post('/api/orders', authenticateToken, (req, res) => {
    const { mobile_id, total_price } = req.body;
    const buyer_user_id = req.user.id;
    db.beginTransaction(err => {
        if (err) return res.status(500).json({ message: "Database error." });
        const orderSql = "INSERT INTO orders (buyer_user_id, mobile_id, total_price) VALUES (?, ?, ?)";
        db.query(orderSql, [buyer_user_id, mobile_id, total_price], (err, result) => {
            if (err) return db.rollback(() => res.status(500).json({ message: "Failed to create order." }));
            const updateMobileSql = "UPDATE mobile SET is_sold = TRUE WHERE mobile_id = ?";
            db.query(updateMobileSql, [mobile_id], (err, result) => {
                if (err || result.affectedRows === 0) return db.rollback(() => res.status(500).json({ message: "Failed to update mobile status." }));
                db.commit(err => {
                    if (err) return db.rollback(() => res.status(500).json({ message: "Transaction failed." }));
                    res.status(201).json({ message: "Purchase successful!" });
                });
            });
        });
    });
});

// --- NEW: GET MY ORDERS ENDPOINT ---
app.get('/api/orders/my-orders', authenticateToken, (req, res) => {
    const buyer_user_id = req.user.id;
    const q = `
        SELECT o.order_id, o.order_date, o.total_price,
               m.brand, m.model, m.image_url,
               u.username as seller_username
        FROM orders o
        JOIN mobile m ON o.mobile_id = m.mobile_id
        JOIN users u ON m.user_id = u.user_id
        WHERE o.buyer_user_id = ?
        ORDER BY o.order_date DESC
    `;
    db.query(q, [buyer_user_id], (err, data) => {
        if (err) return res.status(500).json(err);
        return res.status(200).json(data);
    });
});


// POST /api/contact
app.post('/api/contact', (req, res) => {
    const { name, email, message } = req.body;
    if (!name || !email || !message) return res.status(400).json({ message: "All fields are required." });
    const q = "INSERT INTO contact_us (name, email, message) VALUES (?, ?, ?)";
    db.query(q, [name, email, message], (err, data) => {
        if (err) return res.status(500).json(err);
        return res.status(201).json({ message: "Your message has been sent." });
    });
});

// ADMIN-ONLY ENDPOINTS
// ... (Your existing admin endpoints are here) ...
app.get('/api/admin/users', authenticateToken, authenticateAdmin, (req, res) => {
    const q = "SELECT user_id, username, email, role, created_at FROM users";
    db.query(q, (err, data) => {
        if (err) return res.status(500).json(err);
        return res.status(200).json(data);
    });
});
app.delete('/api/admin/users/:id', authenticateToken, authenticateAdmin, (req, res) => {
    const userId = req.params.id;
    if (userId == req.user.id) return res.status(400).json({ message: "Admin cannot delete their own account." });
    const q = "DELETE FROM users WHERE user_id = ?";
    db.query(q, [userId], (err, data) => {
        if (err) return res.status(500).json(err);
        return res.status(200).json({ message: "User deleted successfully." });
    });
});
app.get('/api/admin/messages', authenticateToken, authenticateAdmin, (req, res) => {
    const q = "SELECT * FROM contact_us ORDER BY submitted_at DESC";
    db.query(q, (err, data) => {
        if (err) return res.status(500).json(err);
        return res.status(200).json(data);
    });
});
app.get('/api/admin/orders', authenticateToken, authenticateAdmin, (req, res) => {
    const q = `
        SELECT o.order_id, o.order_date, o.total_price, 
               u.username as buyer_username, 
               m.brand, m.model
        FROM orders o
        JOIN users u ON o.buyer_user_id = u.user_id
        JOIN mobile m ON o.mobile_id = m.mobile_id
        ORDER BY o.order_date DESC
    `;
    db.query(q, (err, data) => {
        if (err) return res.status(500).json(err);
        return res.status(200).json(data);
    });
});

// ------------------- SERVER INITIALIZATION -------------------
app.listen(port, () => {
  console.log(`Mobile Hub backend server is running on http://localhost:${port}`);
});
