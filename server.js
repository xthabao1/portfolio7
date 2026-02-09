const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');
const path = require('path');
const fs = require('fs').promises;

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));
app.use(express.static(path.join(__dirname)));

// Database file path (using JSON file as simple database)
const DB_FILE = path.join(__dirname, 'database.json');

// Initialize database
async function initDatabase() {
    try {
        await fs.access(DB_FILE);
    } catch {
        const initialData = {
            profile: {
                name: 'Your Name',
                bio: 'Your short bio here',
                email: 'email@example.com',
                phone: '+84 123 456 789',
                birthday: '01/01/2000',
                address: 'Your address',
                avatar: 'https://via.placeholder.com/150'
            },
            about: 'Write your detailed self-introduction here. Share your story, passion, and what makes you unique.',
            contactIntro: 'Feel free to reach out to me. I\'d love to hear from you!',
            resumeItems: [],
            uiTexts: {
                tabAbout: 'About',
                tabResume: 'Resume',
                tabContact: 'Contact',
                aboutTitle: 'About Me',
                resumeTitle: 'My Resume',
                contactTitle: 'Get In Touch',
                labelFullName: 'Full Name',
                labelEmail: 'Email Address',
                labelMessage: 'Your Message',
                sendBtn: 'Send Message'
            }
        };
        await fs.writeFile(DB_FILE, JSON.stringify(initialData, null, 2));
    }
}

// Read database
async function readDatabase() {
    const data = await fs.readFile(DB_FILE, 'utf8');
    return JSON.parse(data);
}

// Write database
async function writeDatabase(data) {
    await fs.writeFile(DB_FILE, JSON.stringify(data, null, 2));
}

// Routes

// Get all data
app.get('/api/data', async (req, res) => {
    try {
        const data = await readDatabase();
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: 'Failed to read data' });
    }
});

// Update profile
app.post('/api/profile', async (req, res) => {
    try {
        const data = await readDatabase();
        data.profile = req.body;
        await writeDatabase(data);
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ error: 'Failed to update profile' });
    }
});

// Update about
app.post('/api/about', async (req, res) => {
    try {
        const data = await readDatabase();
        data.about = req.body.content;
        await writeDatabase(data);
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ error: 'Failed to update about' });
    }
});

// Update contact intro
app.post('/api/contact-intro', async (req, res) => {
    try {
        const data = await readDatabase();
        data.contactIntro = req.body.content;
        await writeDatabase(data);
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ error: 'Failed to update contact intro' });
    }
});

// Get resume items
app.get('/api/resume', async (req, res) => {
    try {
        const data = await readDatabase();
        res.json(data.resumeItems || []);
    } catch (error) {
        res.status(500).json({ error: 'Failed to read resume items' });
    }
});

// Add/Update resume item
app.post('/api/resume', async (req, res) => {
    try {
        const data = await readDatabase();
        if (!data.resumeItems) data.resumeItems = [];
        
        const item = req.body;
        const index = data.resumeItems.findIndex(i => i.id === item.id);
        
        if (index >= 0) {
            data.resumeItems[index] = item;
        } else {
            data.resumeItems.push(item);
        }
        
        await writeDatabase(data);
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ error: 'Failed to save resume item' });
    }
});

// Delete resume item
app.delete('/api/resume/:id', async (req, res) => {
    try {
        const data = await readDatabase();
        data.resumeItems = data.resumeItems.filter(i => i.id != req.params.id);
        await writeDatabase(data);
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ error: 'Failed to delete resume item' });
    }
});

// Update UI texts
app.post('/api/ui-texts', async (req, res) => {
    try {
        const data = await readDatabase();
        data.uiTexts = req.body;
        await writeDatabase(data);
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ error: 'Failed to update UI texts' });
    }
});

// Send contact email
app.post('/api/contact', async (req, res) => {
    const { fullName, emailAddress, message } = req.body;
    
    // Configure email transporter
    // NOTE: You need to configure this with your email service
    // For Gmail, you need to:
    // 1. Enable "Less secure app access" or use App Password
    // 2. Replace 'your-email@gmail.com' and 'your-password' with your credentials
    
    const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: 'your-email@gmail.com', // Replace with your email
            pass: 'your-password' // Replace with your password or app password
        }
    });
    
    const mailOptions = {
        from: emailAddress,
        to: 'xthavan@gmail.com',
        subject: `Contact from Portfolio Website - ${fullName}`,
        text: `Name: ${fullName}\nEmail: ${emailAddress}\n\nMessage:\n${message}`,
        html: `
            <h2>New Contact Message</h2>
            <p><strong>Name:</strong> ${fullName}</p>
            <p><strong>Email:</strong> ${emailAddress}</p>
            <p><strong>Message:</strong></p>
            <p>${message}</p>
        `
    };
    
    try {
        await transporter.sendMail(mailOptions);
        res.json({ success: true });
    } catch (error) {
        console.error('Email error:', error);
        res.status(500).json({ error: 'Failed to send email' });
    }
});

// Admin authentication
app.post('/api/admin/login', (req, res) => {
    const { password } = req.body;
    // In production, use proper authentication with hashed passwords
    if (password === 'admin123') {
        res.json({ success: true, token: 'admin-token' });
    } else {
        res.status(401).json({ error: 'Invalid password' });
    }
});

// Serve index.html for all other routes
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Start server
initDatabase().then(() => {
    app.listen(PORT, () => {
        console.log(`Server is running on http://localhost:${PORT}`);
        console.log('Admin password: admin123');
    });
});
