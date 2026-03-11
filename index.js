const express = require('express');
const fs = require('fs');
const app = express();
const PORT = 3000;

app.use(express.json());

app.get('/api/users', (req, res) => {
    fs.readFile('./users.json', 'utf8', (err, data) => {
        if (err) {
            return res.status(500).json({ error: "Failed to read user data" });
        }
        res.json(JSON.parse(data));
    });
});

app.get('/api/users/:id', (req, res) => {
    const userId = parseInt(req.params.id);

    fs.readFile('./users.json', 'utf8', (err, data) => {
        if (err) return res.status(500).json({ error: "Internal Server Error" });

        const users = JSON.parse(data);
        const user = users.find(u => u.id === userId);

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        res.json(user);
    });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});