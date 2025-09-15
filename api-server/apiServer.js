//code
const express = require('express');
const bodyParser = require('body-parser');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();

// Middleware
app.use(bodyParser.json());
app.use(cors());
app.use('/img', express.static(path.join(__dirname, 'img')));


// Read data from the file
let rawData = fs.readFileSync(path.join(__dirname, 'data', 'data.json'));
let fileData = JSON.parse(rawData);

// Transform the data
let clothes = fileData.clothes.map(item => ({
    name: item.name,
    quantityL: item.quantityL,
    quantityM: item.quantityM,
    quantityS: item.quantityS,
    images: item.images,
    price: item.price
}));

let accessories = fileData.accessories.map(item => ({
    name: item.name,
    quantityL: item.quantityL,
    quantityM: item.quantityM,
    quantityS: item.quantityS,
    images: item.images,
    price: item.price
}));

let users = fileData.users.map(user => ({
    name: user.name,
    surname: user.surname,
    gender: user.gender,
    email: user.email,
    password: user.password,
    cellular: user.cellular,
    country: user.country
}));

let orders = fileData.orders.map(order => ({
    email: order.email,
    spent: order.spent,
    items: [order.items],
    data: order.data
}));

// Function to update data.json every 10 minutes
setInterval(() => {
    let data = {
        clothes: clothes,
        accessories: accessories,
        users: users,
        orders: orders
    };

    fs.writeFile(path.join(__dirname, 'data', 'data.json'), JSON.stringify(data, null, 2), err => {
        if (err) throw err;
        console.log('Data updated successfully');
    });
}, 10 * 60 * 1000); // 10 minutes in milliseconds

// Function to update data.json before server is closed
process.on('SIGINT', () => {
    console.log('Server is shutting down...');
    let data = {
        clothes: clothes,
        accessories: accessories,
        users: users,
        orders: orders
    };

    fs.writeFileSync(path.join(__dirname, 'data', 'data.json'), JSON.stringify(data, null, 2));
    process.exit();
});



// console.log('Clothes:', clothes);
// console.log('Accessories:', accessories);
// console.log('Users:', users);
// console.log('Orders:', orders);

//MAGAZINE ENDPOINTS

// Get all clothes endpoint
app.use('/img', express.static(path.join(__dirname, 'img')));

// const readdir = util.promisify(fs.readdir);

// async function getFiles() {
//   try {
//     let files = await readdir(dirPath);
//     // Use 'files' here
//   } catch (err) {
//     console.error('An error occurred:', err);
//   }
// }

// getFiles();

// Get urls for the cloth accessories

// Get urls for the home
app.get('/homeManWoman', (req, res) => {
    // console.log('homeManWoman');
    let homeClothes = clothes
        .filter(item => item.images && item.images.length > 0)
        .map(item => {
            let dirPath = path.join(__dirname, item.images[0], 'home');
            let files = fs.existsSync(dirPath) ? fs.readdirSync(dirPath) : [];
            return {
                name: item.name,
                images: files.map(file => path.join(item.images[0], 'home', file).replace(/\\/g, '/'))
            };
        });
    res.json(homeClothes);
});

app.get('/homeAccessories', (req, res) => {
    let homeAccessories = accessories
    .filter(item => item.images && item.images.length > 0)
    .map(item => {
        let dirPath = path.join(__dirname, item.images[0], 'home');
        let files = fs.existsSync(dirPath) ? fs.readdirSync(dirPath) : [];
        return {
            name: item.name,
            images: files.map(file => path.join(item.images[0], 'home', file).replace(/\\/g, '/'))
        };
    });
    res.json(homeAccessories);
});


// Get urls for the admin home

app.get('/admin/storage', (req, res) => {
    const token = req.headers['admin-access-token'];
    if (!token) {
        return res.status(401).send({ auth: false, message: 'No token provided.' });
    }

    jwt.verify(token, 'secret_key', (err, decoded) => {
        if (err) {
            return res.status(500).send({ auth: false, message: 'Failed to authenticate token.' });
        }

        // If token is verified
        const userId = decoded.id;
        const user = users.find(user => user.id === userId);

        if (!user || user.name !== 'Admin') {
            return res.status(403).send({ auth: false, message: 'You are not authorized to view this content.' });
        }

        // If user is admin
        const clothesInfo = clothes.map(({ name, quantityL, quantityM, quantityS, price }) => ({ name, quantityL, quantityM, quantityS, price }));
        const accessoriesInfo = accessories.map(({ name, quantityL, quantityM, quantityS, price }) => ({ name, quantityL, quantityM, quantityS, price }));
        storage = [...clothesInfo, ...accessoriesInfo];
        res.json(storage);
    });
});

// to do the jwt.verify in a asyncronus way this ia a method to do it
//  app.get('/api/data', async (req, res) => {
// try {
//     const decoded = await verifyToken(req.headers['x-access-token'], 'secret_key');

// const verifyToken = (token, secret) => {
//     return new Promise((resolve, reject) => {
//         jwt.verify(token, secret, (err, decoded) => {
//             if (err) {
//                 reject(err);
//             } else {
//                 resolve(decoded);
//             }
//         });
//     });
// };

// Get urls for the cloth man
app.get('/clothM', (req, res) => {
    const name = req.query.name;
    const item = clothes.find(item => item.name === name);
    if (!item || !item.images[0]) {
        return res.status(404).json({ error: 'Item not found' });
    }

    let dirPath = path.join(__dirname, item.images[0], 'home');
    let files = fs.existsSync(dirPath) ? fs.readdirSync(dirPath) : [];
    let homeImages = files.map(file => path.join(item.images[0], 'home', file).replace(/\\/g, '/'));

    let dirPathM = path.join(__dirname, item.images[0], 'man');
    let filesM = fs.existsSync(dirPathM) ? fs.readdirSync(dirPathM) : [];
    let manImages = filesM.map(file => path.join(item.images[0], 'man', file).replace(/\\/g, '/'));
    images = [...homeImages, ...manImages];
    res.json({ name: item.name, quantityL: item.quantityL, quantityM: item.quantityM, quantityS: item.quantityS, price: item.price, images });
});

// Get urls for the cloth woman
app.get('/clothW', (req, res) => {
    const name = req.query.name;
    const item = clothes.find(item => item.name === name);
    if (!item || !item.images[0]) {
        return res.status(404).json({ error: 'Item not found' });
    }

    let dirPath = path.join(__dirname, item.images[0], 'home');
    let files = fs.existsSync(dirPath) ? fs.readdirSync(dirPath) : [];
    let homeImages = files.map(file => path.join(item.images[0], 'home', file).replace(/\\/g, '/'));

    let dirPathM = path.join(__dirname, item.images[0], 'woman');
    let filesW = fs.existsSync(dirPathM) ? fs.readdirSync(dirPathM) : [];
    let manImages = filesW.map(file => path.join(item.images[0], 'woman', file).replace(/\\/g, '/'));
    images = [...homeImages, ...manImages];
    res.json({ name: item.name, quantityL: item.quantityL, quantityM: item.quantityM, quantityS: item.quantityS, price: item.price, images });
});

// Get urls for the cloth accessories
app.get('/clothA', (req, res) => {
    const name = req.query.name;
    const item = accessories.find(item => item.name === name);
    if (!item || !item.images[0]) {
        return res.status(404).json({ error: 'Item not found' });
    }
    let dirPath = path.join(__dirname, item.images[0], 'more');
    let files = fs.existsSync(dirPath) ? fs.readdirSync(dirPath) : [];
    images = files.map(file => path.join(item.images[0], 'more', file).replace(/\\/g, '/'));
    res.json({ name: item.name, quantityL: item.quantityL, quantityM: item.quantityM, quantityS: item.quantityS, price: item.price, images });
});

// delete cloth
app.delete('/user/pay', (req, res) => {
    const token = req.headers['authorization'];

    if (!token) {
        res.status(401).send({ auth: false, message: 'No token provided.' });
        return 
    }

    jwt.verify(token, 'secret_key', (err, decoded) => {
        if (err) {
            res.status(500).send({ auth: false, message: 'Failed to authenticate token.' });
            return 
        }
        // If token is verified
        const userId = decoded.id;
        const user = users.find(user => user.id === userId);
        if (!user) {
            res.status(403).send({ auth: false, message: 'You are not authorized.' });
            return
        }
    })
        
    const deleteList = req.body;
    if(!deleteList) {
        res.status(400).json({ error: 'No items to delete' });
        return
    }

    // Update clothes and accessories
    deleteList.forEach(item => {
        
        const name = item[0]; 
        const quantityL = item[1];
        const quantityM= item[2];
        const quantityS  = item[3];

        // Update clothes
        clothes.forEach(cloth => {
            if (cloth.name === name) {
                const quantityLTemp1 = cloth.quantityL - quantityL;
                const quantityMTemp1 = cloth.quantityM - quantityM;
                const quantitySTemp1 = cloth.quantityS - quantityS;
                if (quantityLTemp1 < 0 || quantityMTemp1 < 0 || quantitySTemp1 < 0) {
                    res.status(400).json({ error: 'Invalid quantity' });
                    return
                }
                cloth.quantityL = quantityLTemp1
                cloth.quantityM = quantityMTemp1 
                cloth.quantityS = quantitySTemp1
            }
        });
 
        // Update accessories
        accessories.forEach(accessory => {
            if (accessory.name === name) {
                const quantityLTemp2 = accessory.quantityL - quantityL;
                const quantityMTemp2 = accessory.quantityM - quantityM;
                const quantitySTemp2 = accessory.quantityS - quantityS;
                if (quantityLTemp2 < 0 || quantityMTemp2 < 0 || quantitySTemp2 < 0) {
                    res.status(400).json({ error: 'Invalid quantity' });
                    return
                }
                accessory.quantityL = quantityLTemp2
                accessory.quantityM = quantityMTemp2 
                accessory.quantityS = quantitySTemp2
            }
        });
    });
    // console.log(accessories)
    res.status(200).json({ message: 'Items deleted successfully' });
});

// modify quantity cloth
app.post('/admin/quantity', (req, res) => {
    // Check if the request is from the admin
    const token = req.headers['admin-access-token'];
    if (!token) {
        return res.status(403).send({ auth: false, message: 'No token provided.' });
    }

    jwt.verify(token, 'secret_key', function(err, decoded) {
        if (err) {
            return res.status(500).send({ auth: false, message: 'Failed to authenticate token.' });
        }

        // If token is verified
        const { number, whichSize, nameCloth } = req.body;

        // Find the cloth in clothes or accessories
        let foundItem = clothes.find(item => item.name === nameCloth) || accessories.find(item => item.name === nameCloth);

        if (!foundItem) {
            return res.status(404).send({ message: 'Item not found.' });
        }

        // Modify the quantity based on the size
        switch (whichSize) {
            case 'L':
                foundItem.quantityL = number;
                break;
            case 'M':
                foundItem.quantityM = number;
                break;
            case 'S':
                foundItem.quantityS = number;
                break;
            default:
                return res.status(400).send({ message: 'Invalid size.' });
        }

        res.status(200).send({ message: 'Quantity updated successfully.' });
    });
});


//ACCESS CONTROL
// Delete user registration endpoint
app.delete('/admin/deleteUser', (req, res) => {
    // Check if the request is from the admin
    const token = req.headers['admin-access-token'];
    if (req.headers['admin-access-token']) {

        if (!token) {
            return res.status(401).send({ auth: false, message: 'No token provided.' });
        }
    
        jwt.verify(token, 'secret_key', (err, decoded) => {
            if (err) {
                return res.status(500).send({ auth: false, message: 'Failed to authenticate token.' });
            }});

        const user = users.find(user => user.email === req.query.email);
        if (user && user.email !== 'admin@admin.com') {
            // Remove the user from the users array
            users = users.filter(u => u.email !== user.email);
            res.status(200).send({ message: 'User deleted successfully' });
        } else {
            // If the user is not found or is an admin, send an error response
            res.status(400).send({ message: 'User not found' });
        }
    } else {
        // If the request is not from the admin, send an error response
        res.status(403).send({ message: 'You are not an admin' });
    }
});


// Get all users endpoint
app.get('/admin/users', (req, res) => {
    const token = req.headers['admin-access-token'];
    if (!token) {
        return res.status(401).send({ auth: false, message: 'No token provided.' });
    }

    jwt.verify(token, 'secret_key', (err, decoded) => {
        if (err) {
            return res.status(500).send({ auth: false, message: 'Failed to authenticate token.' });
        }

        // If token is verified
        const userId = decoded.id;
        const user = users.find(user => user.id === userId);

        if (!user || user.name !== 'Admin') {
            return res.status(403).send({ auth: false, message: 'You are not authorized to view this content.' });
        }

        // If user is admin, copy the users array and remove the password field
        const usersWithoutPasswords = users.map(({ password, ...user }) => user);
        return res.json([usersWithoutPasswords]); 
    });
});

// Register endpoint
app.post('/register', async (req, res) => {
    const { name, surname, gender, email, password, cellular, country } = req.body;

    // Check if email already exists
    const userExists = users.find(user => user.email === email);
    if (userExists) {
        return res.status(400).json({ error: 'Email already exists' });
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Store the user
    users.push({ name, surname, gender, email, password: hashedPassword, cellular, country });

    // Create a token
    const token = jwt.sign({ email: email }, 'secret_key', { expiresIn: '1h' });

    res.status(201).json({ message: `User registered successfully. User = ${users[users.length-1].name}`, token });
});

// Login endpoint
app.post('/login', (req, res) => {
    const { email, password } = req.body;

    // Find the user
    const user = users.find(user => user.email === email);
    if (!user) {
        return res.status(400).json({ error: 'Invalid email or password' });
    }

    // Check the password
    const validPassword = bcrypt.compareSync(password, user.password);
    if (!validPassword) {
        return res.status(400).json({ error: 'Invalid email or password' });
    }
    // Create a token
    const token = jwt.sign({ email: user.email }, 'secret_key', { expiresIn: '1h' });

    // Check if the user is an admin
    if (user.email === 'admin@admin.com' && bcrypt.compareSync(password, user.password)) {
        return res.status(200).json({ message: 'Admin logged in successfully', token });
    }

    res.status(201).json({ message: 'User logged in successfully', token });
});

// Get user info endpoint
app.get('/user/data', (req, res) => {
    const token = req.headers['access-token'];
    if (!token) {
        return res.status(401).send('Access Denied');
    }
    const verified = jwt.verify(token, 'secret_key');
    if (!verified) {
        return res.status(400).send('Invalid Token');
    }

    const user = users.find(user => user.email === verified.email);
    if (!user) {
        return res.status(400).send('User does not exist');
    }

    // Exclude password from the user data
    const { password, ...userWithoutPassword } = user;

    res.send(userWithoutPassword);
});


app.delete('/user/deleteUser', (req, res) => {
    const email = req.headers['user-email'];
    const password = req.query.password;

    const userIndex = users.findIndex(user => user.email === email);

    if (userIndex === -1 || users[userIndex].name === 'Admin') {
        res.status(400).send('Error in deleting user');
        return;
    }

    const user = users[userIndex];

    if (!bcrypt.compareSync(password, user.password)) {
        res.status(400).send('Error in deleting user');
        return;
    }

    users.splice(userIndex, 1);

    res.send(true);
});

// Order endpoint

app.post('/addToOrders', (req, res) => {
    const token = req.headers['access-token'];
    const { items, total, orderDate } = req.body;

    if (!token) {
        return res.status(400).send('Access token is missing');
    }

    try {
        const decoded = jwt.verify(token, 'secret_key'); 

        const userIndex = users.findIndex(user => user.email === decoded.email);

        if (userIndex === -1) {
            return res.status(400).send('User not found');
        }

        orders.push({
            email: decoded.email,
            spent: total,
            items: items,
            data: orderDate
        });
        // console.log(orders);

        res.send(true);
    } catch (err) {
        console.error('Error in adding items to orders', err);
        res.status(400).send('Invalid token');
    }
});

// Get all orders endpoint
app.get('/admin/orders', (req, res) => {
    const token = req.headers['admin-access-token'];
    if (!token) {
        return res.status(401).send({ auth: false, message: 'No token provided.' });
    }

    jwt.verify(token, 'secret_key', (err, decoded) => {
        if (err) {
            return res.status(500).send({ auth: false, message: 'Failed to authenticate token.' });
        }

        // If token is verified
        const userId = decoded.id;
        const user = users.find(user => user.id === userId);

        if (!user || user.name !== 'Admin') {
            return res.status(403).send({ auth: false, message: 'You are not authorized to view this content.' });
        }

        // If user is admin, send the orders array
        return res.json(orders); 
    });
});

// Set element endpoint
app.post('/admin/addElement', (req, res) => {
    const token = req.headers['admin-access-token'];
    if (!token) {
        return res.status(401).send('Access denied. No token provided.');
    }

    jwt.verify(token, 'secret_key', (err, decoded) => {
        if (err) {
            return res.status(400).send('Invalid token.');
        }
        // If token is verified
        const userId = decoded.id;
        const user = users.find(user => user.id === userId);

        if (!user || user.name !== 'Admin') {
            return res.status(403).send({ auth: false, message: 'You are not authorized to view this content.' });
        }

            const { name, price, quantityL, quantityM,quantityS,images , type} = req.body;
            // console.log(req.body);
            if (type === 'clothes') { 

                if (clothes.find(cloth => cloth.name === name)) {
                    return res.status(400).send('Cloth with this name already exists.');
                }

                clothes.push({ name, price, quantityL, quantityM, quantityS, images });
                return res.json("Element added successfully."); 
            } else if (type === 'accessories') {
                if (accessories.find(accessory => accessory.name === name)) {
                    return res.status(400).send('Accessory with this name already exists.');
                }

                accessories.push({ name, price, quantityL, quantityM, quantityS, images });
                return res.json("Element added successfully."); 
            } else {
                return res.status(400).send('Invalid type.');
            }

            return res.send('Element added successfully.');
        
    });
});


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

//end code