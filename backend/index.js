const express = require("express");
const app = express();
const mongoose = require("mongoose");
const jwt = require("jsonwebtoken");
const multer = require("multer");
const path =require("path");
const cors = require("cors");
const bcrypt = require('bcrypt');
const saltRounds = 10;
require('dotenv').config();
const { Client, Environment } = require('square');


const port = process.env.PORT || 4000;
if (process.env.NODE_ENV === 'production') {
    console.log('Running in production mode');
} else {
    console.log('Running in development mode');
}

app.use(express.json());
app.use(cors());

// database connection with mongodb
mongoose.connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 10000}).then(() => {
    console.log("Successfully connected to MongoDB.");
  }).catch(err => {
    console.error("Connection error", err);
  });
// API Creation
app.get("/",(req,res)=>{
    res.send("Express App is Running")
    console.log
})

// Image Storage Engine

const storage = multer.diskStorage({
    destination: './upload/images',
    filename: (req,file,cb)=>{
        return cb(null,`${file.fieldname}_${Date.now()}${path.extname(file.originalname)}`)
    }
})

const upload = multer({storage:storage})

//creating upload end point for images
app.use('/images',express.static(path.join(__dirname, 'upload/images')))
app.post("/upload", upload.single('product'),(req,res)=>{
    res.json({
        success: 1,
        image_url:`http://localhost:${port}/images/${req.file.filename}`
    })
})

const squareClient = new Client({
    accessToken: process.env.SQUARE_ACCESS_TOKEN,
    environment: Environment.Sandbox // Change to Environment.Production when you're ready to go live
  });

const Product = mongoose.model("Product",{
    id:{
        type: Number,
        required:true,
    },
    square_id:{
        type: String,
    },
    name:{
        type: String,
        required:true,
    },
    desc:{
        type: String,
        required: true,
    },
    category:{
        type: String,
        required: true,
    },
    sub_category:{
        type: String,
    },
    image:{
        type: String,
        required: true,
    },
    new_price:{
        type: Number,
        required: true,
    },
    old_price:{
        type: Number,
    },
    box_size:{
        type: Number,
        required: true,
    },
    finish:{
        type: String,
        required: true,
    },
    r_rating:{
        type: String,
        
    },
    size: { 
        type: String,
        required: true
    },
    rectified:{
        type: String,
        
    },
    brand:{
        type: String,
        required: true,
    },
    thickness:{
        type: Number,
        required: true,
    },
    material:{
        type: String,
        
    },
    colour:{
        type: [String], // Change to array of strings
        required: true,
    },
    pallet:{
        type: String,
        required: true,
    },
    ac_rating:{
        type: String,
        
    },
    warranty:{
        type: String,
        
    },
    underfloor_heat:{
        type: String,
        
    },
    water_protection:{
        type: String,
        
    },
    date:{
        type: Date,
        default: Date.now,
    },
    available:{
        type: Boolean,
        default: true,
    }
})

module.exports = { Product };

app.post('/addproduct', async (req,res)=>{
    let products = await Product.find({});
    let id;
    if(products.length>0){
        let last_product_array = products.slice(-1);
        let last_product = last_product_array[0];
        id = last_product.id+1;
    }else{
        id=1;
    }
    const product = new Product({
        id:id,
        square_id:req.body.square_id,
        name:req.body.name,
        desc:req.body.desc,
        category:req.body.category,
        sub_category:req.body.sub_category,
        image:req.body.image,
        new_price:req.body.new_price,
        old_price:req.body.old_price,
        box_size:req.body.box_size,
        finish:req.body.finish,
        r_rating:req.body.r_rating,
        size:req.body.size,
        material:req.body.material,
        brand:req.body.brand,
        rectified:req.body.rectified,
        thickness:req.body.thickness,
        colour: req.body.colour,
        pallet: req.body.pallet,
        ac_rating: req.body.ac_rating,
        warranty: req.body.warranty,
        underfloor_heat: req.body.pallet,
        water_protection: req.body.water_protection,
    });
    console.log(product);
    await product.save();
    console.log("saved product");
    res.json({
        success:true,
        name:req.body.name,
    })
})

//Creating API for removing products
app.post('/removeproduct', async (req,res)=>{
    await Product.findOneAndDelete({id:req.body.id});
    console.log("Removed Product");
    res.json({
        success:true,
        name:req.body.name,
    })
})

// Creating API Pull all Products
app.get('/allproducts', async (req,res)=>{
    let products = await Product.find({});
    console.log("All Products Fetched");
    res.send(products);
})



// User Schema
const Users = mongoose.model('Users',{
    name:{
        type:String,
    },
    email:{
        type: String,
        unique:true,
    },
    password:{
        type:String
    },
    cartData: {
        type: Map,
        of: {
          count: { type: Number, default: 0 },
          totalBoxes: { type: Number, default: 0 },
          totalArea: { type: Number, default: 0.0 },
          totalCost: { type: Number, default: 0.0 }
        }
    },
    date:{
        type:Date,
        default:Date.now,
    },
    isAdmin: {
        type: Boolean,
        default: false, // default to false for non-admin users
    }
})

// creating end point for registration users

app.post('/signup', async (req, res) => {
    // Check if the email already exists in the database
    let check = await Users.findOne({ email: req.body.email });
    if (check) {
        return res.status(400).json({ success: false, errors: "E-Mail already exists" });
    }

    // Hash the password using bcrypt
    const hashedPassword = await bcrypt.hash(req.body.password, saltRounds);

    // Initialize cart data
    let cart = new Map();
    for (let i = 0; i < 300; i++) {
        cart.set(i.toString(), {
            count: 0,
            totalBoxes: 0,
            totalArea: 0.0,
            totalCost: 0.0
        });
    }

    // Create a new user with the hashed password
    const user = new Users({
        name: req.body.username,
        email: req.body.email,
        password: hashedPassword, // Store the hashed password instead of plain text
        cartData: cart
    });

    // Save the user in the database
    await user.save();

    // Generate a JWT token
    const token = jwt.sign({ user: { id: user._id } }, process.env.JWT_SECRET);

    // Respond with the success message and token
    res.json({
        success: true,
        token
    });
});

// middleware to fetch user and verify admin
const fetchAdmin = async (req, res, next) => {
    const token = req.header('auth-token');
    if (!token) {
        return res.status(401).send({ errors: "Invalid authentication token1" });
    }
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        if (!decoded.user.isAdmin) {
            return res.status(403).send({ errors: "Access denied. Not an admin." });
        }
        req.user = decoded.user;
        next();
    } catch (error) {
        console.error("Error verifying token:", error);
        return res.status(401).send({ errors: "Invalid authentication token" });
    }
};



app.post('/admin/login', async (req, res) => {
    console.log("Attempting to log in with email:", req.body.email); // Log email

    let user = await Users.findOne({ email: req.body.email });
    if (!user) {
        console.log("User not found");
        return res.status(401).json({ success: false, errors: 'Email not found' });
    }

    const passCompare = await bcrypt.compare(req.body.password, user.password);
    if (!passCompare) {
        console.log("Incorrect Password");
        return res.status(401).json({ success: false, errors: 'Incorrect Password' });
    }

    if (!user.isAdmin) {
        console.log("Not an admin");
        return res.status(403).json({ success: false, errors: 'Not authorized' });
    }

    const token = jwt.sign({ user: { id: user._id, isAdmin: user.isAdmin } }, process.env.JWT_SECRET);
    res.json({ success: true, token });
});

app.use('/admin', fetchAdmin);

app.get('/admin/dashboard', (req, res) => {
    res.send("Welcome to the admin dashboard");
});
// Creating endpoint for login
app.post('/login', async (req, res) => {
    // Attempt to find the user by email
    let user = await Users.findOne({ email: req.body.email });
    if (user) {
        // Use bcrypt to compare the submitted password with the stored hash
        const passCompare = await bcrypt.compare(req.body.password, user.password);
        if (passCompare) {
            // If the passwords match, create a token
            const token = jwt.sign({ user: { id: user._id, isAdmin: user.isAdmin } }, process.env.JWT_SECRET);
            res.json({
                success: true,
                token
            });
        } else {
            // If the passwords do not match, return an error
            res.json({
                success: false,
                errors: "Incorrect Password"
            });
        }
    } else {
        // If no user is found with the provided email, return an error
        res.json({
            success: false,
            errors: "Email not found"
        });
    }
});

// creating endpoint for new sale data
app.get('/saleitems', async (req,res)=>{
    let products = await Product.find({});
    let onsale = products.slice(0).slice(-5);
    console.log("onSale Items Fetched")
    res.send(onsale);
})

//creating endpoint for popular data
app.get('/popularproducts', async (req,res)=>{
    let products = await Product.find({});
    let popularProducts = products.slice(0,4);
    console.log("popular fetched");
    res.send(popularProducts);
})

// Endpoint for fetching related products with flexible matching
app.get('/relatedproducts/:id', async (req, res) => {
    try {
        const currentProduct = await Product.findById(req.params.id);
        if (!currentProduct) {
            return res.status(404).json({ success: false, message: "Product not found" });
        }

        // Define similar finishes - this could be more dynamic based on your data
        const similarFinishes = ['glossy', 'matte', 'satin']; // Assuming the current finish needs to be matched flexibly
        if (currentProduct.finish === 'glossy') {
            similarFinishes.push('semi-gloss', 'high-gloss');
        } else if (currentProduct.finish === 'matte') {
            similarFinishes.push('flat', 'eggshell');
        }

        // Size flexibility: allow slight variations in size
        const sizeVariation = 5; // 5 cm variation in size allowed
        const sizeParts = currentProduct.size.split('x').map(Number); // assuming size format like "60x60"
        const sizeMin = sizeParts.map(size => size - sizeVariation);
        const sizeMax = sizeParts.map(size => size + sizeVariation);

        // Finding related products with flexibility
        const relatedProducts = await Product.find({
            _id: { $ne: currentProduct._id }, // exclude the current product
            category: currentProduct.category,
            sub_category: currentProduct.sub_category,
            size: { 
                $gte: sizeMin.join('x'), 
                $lte: sizeMax.join('x')
            },
            finish: { $in: similarFinishes },
            r_rating: currentProduct.r_rating,
        }).limit(4); // limit the number of related products

        res.json({
            success: true,
            message: "Related products fetched successfully",
            products: relatedProducts
        });
    } catch (error) {
        res.status(500).json({ success: false, message: "Internal server error", errors: error.message });
    }
});

// middleware fetch user
const fetchUser = async (req, res, next) => {
    const token = req.header('auth-token');
    if (!token) {
        return res.status(401).send({ errors: "Invalid authentication token" });
    }
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded.user;
        next();
    } catch (error) {
        console.error("Error verifying token:", error);
        return res.status(401).send({ errors: "Invalid authentication token" });
    }
}

// creating endpoint adding cartData
app.post('/addtocart', fetchUser, async (req, res) => {
    const { itemId, totalBoxes, totalArea, totalCost } = req.body;
    const stringItemId = itemId.toString();  // Convert itemId to string
    let userData = await Users.findOne({_id: req.user.id});

    if (!userData.cartData.has(stringItemId)) {
        userData.cartData.set(stringItemId, {
            count: 1,
            totalBoxes,
            totalArea,
            totalCost
        });
    } else {
        let itemData = userData.cartData.get(stringItemId);
        userData.cartData.set(stringItemId, {
            count: itemData.count + 1,
            totalBoxes: itemData.totalBoxes + totalBoxes,
            totalArea: itemData.totalArea + totalArea,
            totalCost: itemData.totalCost + totalCost
        });
    }

    await Users.findOneAndUpdate({_id: req.user.id}, {cartData: userData.cartData});
    res.json({ success: true, message: "Item added to cart" });
});

// creating endpoint to remove product from cartdata
app.post('/removefromcart', fetchUser, async (req, res) => {
    const { itemId } = req.body;
    const stringItemId = itemId.toString();  // Convert itemId to string to match key type in Map
    let userData = await Users.findOne({_id: req.user.id});

    if (userData.cartData.has(stringItemId)) {
        let itemData = userData.cartData.get(stringItemId);
        if (itemData.count > 1) {
            // Reduce count and adjust totals proportionally
            userData.cartData.set(stringItemId, {
                ...itemData,
                count: itemData.count - 1,
                totalBoxes: itemData.totalBoxes - (itemData.totalBoxes / itemData.count),
                totalArea: itemData.totalArea - (itemData.totalArea / itemData.count),
                totalCost: itemData.totalCost - (itemData.totalCost / itemData.count)
            });
        } else {
            // Reset totals to zero but keep the item
            userData.cartData.set(stringItemId, {
                count: 0,
                totalBoxes: 0,
                totalArea: 0.0,
                totalCost: 0.0
            });
        }
    }

    await Users.findOneAndUpdate({_id: req.user.id}, { cartData: userData.cartData });
    res.json({ success: true, message: "Item updated in cart" });
});

//creating endpoint for cartdata (users cart saver)
app.post('/getcart', fetchUser, async (req,res)=>{
    console.log("got cart");
    let userData = await Users.findOne({_id:req.user.id});
    res.json(userData.cartData);
})
function replacer(key, value) {
    if (typeof value === 'bigint') {
        return value.toString();
        
    } else {
        return value;
    }
}
const testData = {
    normalNumber: 42,
    bigNumber: BigInt(123456789012345678901234567890)
};

// Serialize the test data using the replacer
const serializedData = JSON.stringify(testData, replacer);

console.log(serializedData);
// square payment function
app.post('/processPayment', async (req, res) => {
    const { sourceId, amount, verificationToken, locationId } = req.body;
    const idempotencyKey = new Date().getTime().toString();

    const paymentRequest = {
        sourceId,
        amountMoney: {
            amount: amount,
            currency: 'GBP'
        },
        idempotencyKey,
        verificationToken,
        locationId // Ensure locationId is included in the request
    };

    try {
        const result = await squareClient.paymentsApi.createPayment(paymentRequest);
        res.json({ success: true, payment: result });
    } catch (error) {
        console.error('Failed to process payment:', error);
        res.status(500).json({ success: false, message: error.message });
    }
});



// Function to process payment
async function processPayment(sourceId, amountInCents, idempotencyKey) {
    const paymentRequest = {
        sourceId,
        amountMoney: {
            amount: amountInCents, // Ensure this is an integer.
            currency: 'GBP'
        },
        idempotencyKey
    };

    try {
        const response = await squareClient.paymentsApi.createPayment(paymentRequest);
        return response.result;
    } catch (error) {
        console.error('Failed to make a payment:', error);
        throw error;
    }
}

// OAuth Redirect Endpoint
app.get('/oauth/callback', async (req, res) => {
    const { code } = req.query; // Square sends the auth code here
    if (!code) {
        return res.status(400).json({ error: 'Authorization code is required' });
    }

    try {
        // Exchange the authorization code for an access token
        const response = await fetch('https://connect.squareup.com/oauth2/token', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                client_id: process.env.SQUARE_CLIENT_ID,
                client_secret: process.env.SQUARE_CLIENT_SECRET,
                code: code,
                grant_type: 'authorization_code',
                redirect_uri: 'http://localhost:4000/oauth/callback' // This must match the URI registered in Square
            })
        });
        const data = await response.json();

        if (data.access_token) {
            // Store the access token and refresh token securely (e.g., in your database)
            res.json({ success: true, message: "OAuth token received.", accessToken: data.access_token });
        } else {
            res.status(400).json({ success: false, message: "Failed to obtain access token", details: data });
        }
    } catch (error) {
        console.error("Error during OAuth token exchange:", error);
        res.status(500).json({ success: false, message: "Server error" });
    }
});

app.post('/create-payment', async (req, res) => {
    const { sourceId, amount } = req.body;
    try {
        const { paymentsApi } = squareClient;
        const response = await paymentsApi.createPayment({
            sourceId: sourceId,
            amountMoney: {
                amount: amount, // amount in the smallest currency unit, e.g., cents
                currency: 'GBP'
            },
            idempotencyKey: new Date().getTime().toString()
        });
        res.json(response.result);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

const userSchema = new mongoose.Schema({
    // existing fields
    squareAccessToken: String,
    squareRefreshToken: String,
    squareTokenExpiry: Date,
});



app.listen(port,(error)=>{
    if (!error) {
        console.log("server running on port " +port)
    }else{
        console.log("Error :"+error)
    }
})