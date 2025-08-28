import express from 'express';
import cors from 'cors';
import fs from 'fs';

const app = express();
app.use(cors());
app.use(express.json());

const USERS_FILE = './users.json';

// ✅ Helper function: read users from file
function readUsers() {
  try {
    const data = fs.readFileSync(USERS_FILE, 'utf8');
    return JSON.parse(data);
  } catch (err) {
    return []; // if file doesn’t exist yet
  }
}

// ✅ Helper function: write users to file
function writeUsers(users) {
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
}

// Default route
app.get('/api/message', (req, res) => {
  res.json({ message: "Hello from the backend!" });
});

// ✅ Add a new user (POST)
app.post('/api/users', (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({ message: "Name and email are required" });
  }

  const users = readUsers();
  const newUser = { id: users.length + 1, name, email };
  users.push(newUser);

  writeUsers(users);

  res.status(201).json({ message: "User added successfully", user: newUser });
});

// ✅ Get all users (GET)
app.get('/api/users', (req, res) => {
  const users = readUsers();
  res.json(users);
});

app.listen(3000, () => {
  console.log("🚀 Server is running on http://localhost:3000");
});
