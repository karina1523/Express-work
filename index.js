import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(cors());
app.use(express.json());
app.use(express.static('public')); 

let users = ['Ali', 'Vali', 'Abbos'];


app.get('/api/users', (req, res) => {
    res.json(users);
});

app.post('/api/users', (req, res) => {
    const { name } = req.body;
    
    if (!name || name.trim() === '') {
        return res.status(400).json({ error: 'Name required' });
    }

    const trimmedName = name.trim();

    if (trimmedName.length < 3) {
        return res.status(400).json({ error: 'Min 3 chars' });
    }

    if (users.includes(trimmedName)) {
        return res.status(400).json({ error: 'Already exists' });
    }

    users.push(trimmedName);
    
    res.status(201).json({ 
        success: true, 
        message: `${trimmedName} qo'shildi`,
        users: users 
    });
});

app.delete('/api/users/:name', (req, res) => {
    const { name } = req.params;
    
    if (!users.includes(name)) {
        return res.status(404).json({ error: 'User not found' });
    }
    
    users = users.filter(user => user !== name);
    
    res.json({ 
        success: true, 
        message: `${name} o'chirildi`,
        users: users 
    });
});

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

const PORT = 4200;
app.listen(PORT, () => {
    console.log(`✅ Server is running on http://localhost:4200`);
    console.log(`📁 Static files from: ${path.join(__dirname, 'public')}`);
});