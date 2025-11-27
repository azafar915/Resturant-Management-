// Restaurant Management System (RMS)
//Modules
const express = require('express');
const db = require('mongoose');
const app = express();
const path = require('path');

// Middleware to parse incoming requests
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Restaurant Management System (RMS) Database Connection
const connectionString = 'mongodb://localhost:27017/resturant';
db.connect(connectionString)
    .then(() => console.log('Connected to MongoDB'))
    .catch((err) => console.error('Connection error', err));


// Example Schema and Model for (System User)
const userSchema = new db.Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
    },
    password: {
        type: String,
        required: true,
        minlength: 6,
    }
})
const User = db.model('users', userSchema);                       // User Model
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, "views/app_nav.html"));
});

// User List
app.get('/user/list', (req, res) => {
    res.sendFile(path.join(__dirname, "views/user_list.html"));
});
// Route to add USER with HTML FORM ---->>
app.get('/user/signup', (req, res) => {
    res.sendFile(path.join(__dirname, "views/signup.html"));
});

//Signup Route
app.post('/user/signup', async (req, res) => {
    try {
        const newUser = new User(req.body);
        const savedUser = await newUser.save();                                                           //data saving to db
        res.status(201).json({ msg: "New User Saved", data: savedUser });                  //msg to client-side
    } catch (error) {
        res.status(400).json({ msg: "Error in New_User Saving", err: error });
    }
});

// Route to view USERs
app.get('/user/viewall', async (req, res) => {
    try {
        const allUsers = await User.find();                                                           //getting data from db
        res.status(201).json(allUsers);                  //Data view to client-side
    } catch (error) {
        res.status(400).json({ msg: "Error in Data Fetching", err: error });
    }
});


////  Change Password Form \\\\
app.get('/user/update', (req, res) => {
    res.sendFile(path.join(__dirname, "views/user_update.html"));
});
//Change User Password 
app.post('/user/update', async (req, res) => {
    try {
        const userEmail = (req.body.email);
        const userNewPassword = (req.body.password);
        const changePassword = await User.findOneAndUpdate(
            { email: userEmail },                                          //filter
            { $set: { password: userNewPassword } },      //Update value
            { new: true }
        );
        if (changePassword) {
            res.status(201).json({ msg: "Password Update for ", email: userEmail });
        }
        else {
            res.status(404).json({ msg: "User Not Found", err: error });
        }
    } catch (error) {
        res.status(500).json({ message: 'Internal Server Error', SERVER_ERROR: error });
    }
});


////  DELETE USER FORM  \\\\
app.get('/user/delete', (req, res) => {
    res.sendFile(path.join(__dirname, "views/user_delete.html"));
});

//DELETE USER
app.post('/user/delete', async (req, res) => {
    try {
        const userEmail = (req.body.email);
        const changePassword = await User.findOneAndDelete(
            { email: userEmail },
            { new: true }
        );
        if (changePassword) {
            res.status(201).json({ msg: "User Delete" });
        }
        else {
            res.status(404).json({ msg: "User Not Found", err: error });
        }
    } catch (error) {
        res.status(500).json({ message: 'Internal Server Error', SERVER_ERROR: error });
    }
});
const menuSchema = new db.Schema({
    name: {
        type: String,
        required: true,
    },
    price: {
        type: Number,
        required: true,
    },
    category: {
        type: String,
        required: true,
    },
    description: {
        type: String,
    },
    availability: {
        type: Boolean,
        required: true,
    },
});
const MenuItem = db.model('menuItems', menuSchema); // Menu Item Model
app.get('/menu', (req, res) => {
    res.sendFile(path.join(__dirname, "views/menu.html"));
});

app.post('/menu/add', async (req, res) => {
    try {
        const newItem = new MenuItem(req.body);
        const savedItem = await newItem.save();
        res.status(201).json({ msg: "New Menu Item Added", data: savedItem });
    } catch (error) {
        res.status(400).json({ msg: "Error in Adding Menu Item", error });
    }
});

// View all menu items
app.get('/menu/viewall', async (req, res) => {
    try {
        const allItems = await MenuItem.find();
        res.status(200).json(allItems);
    } catch (error) {
        res.status(500).json({ msg: "Error in Fetching Menu Items", error });
    }
});

// Update a menu item
app.post('/menu/update', async (req, res) => {
    try {
        const { id, name, price, category, description, availability } = req.body;
        const updatedItem = await MenuItem.findByIdAndUpdate(
            id,
            { name, price, category, description, availability },
            { new: true }
        );
        if (updatedItem) {
            res.status(200).json({ msg: "Menu Item Updated", data: updatedItem });
        } else {
            res.status(404).json({ msg: "Menu Item Not Found" });
        }
    } catch (error) {
        res.status(500).json({ msg: "Error in Updating Menu Item", error });
    }
});

// Delete a menu item
app.post('/menu/delete', async (req, res) => {
    try {
        const { id } = req.body;
        const deletedItem = await MenuItem.findByIdAndDelete(id);
        if (deletedItem) {
            res.status(200).json({ msg: "Menu Item Deleted", data: deletedItem });
        } else {
            res.status(404).json({ msg: "Menu Item Not Found" });
        }
    } catch (error) {
        res.status(500).json({ msg: "Error in Deleting Menu Item", error });
    }
});

// Start the server
const PORT = 7070;
const HOST = "localhost";
const maxConnection = "100";
app.listen(PORT, HOST, maxConnection, () => {
    console.log(`App running on http://${HOST}:${PORT}/`);
});


