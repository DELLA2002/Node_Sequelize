const path = require('path');
const bodyParser = require('body-parser');
const sequelize = require('./util/database');
const express = require('express');

const Product = require('./models/product');
const User = require('./models/user');
const Cart = require('./models/cart');
const cartItem = require('./models/cart-item');
const orderItem = require('./models/order-item');
const Order = require('./models/order');

// const expressHbs = require('express-handlebars');

const app = express();

// app.engine('hbs' , expressHbs({layoutsDir: "views/layouts/" , defaultLayout: "main-layout" , extname: "hbs"}));
app.set('view engine' , 'ejs');
app.set('views');

const adminRoutes = require('./routes/admin');
const shopRoutes = require('./routes/shop');


app.use(bodyParser.urlencoded({extended: false}));
app.use(express.static(path.join(__dirname , 'public')));

app.use((req , res , next) => {
    User.findByPk(1)
    .then(user => {
        req.user = user;
        next();
    })
    .catch( err => console.log(err));
})

app.use('/admin',adminRoutes);
app.use(shopRoutes);

app.use((req, res , next) => {
    res.status(404).render('notfound' , {docTitle : "page not found"});
})

Product.belongsTo(User , {constraints: true , onDelete: 'CASCADE'});
User.hasMany(Product);
User.hasOne(Cart);
Cart.belongsTo(User);
Cart.belongsToMany(Product , {through : cartItem});
Product.belongsToMany(Cart , {through : cartItem});
Order.belongsTo(User);
User.hasMany(Order);
Order.belongsToMany(Product , {through : orderItem});

sequelize
    // .sync({force : true})
    .sync()
    .then(result => {
        return User.findByPk(1);
    })
    .then(user => {
        if (!user) {
            return User.create({name: "Mohamed" , email:"mohamed@gmail.com"});
        }
        return user
    })
    .then(user => {
        // console.log(result);
        // console.log(user);
        return user.createCart();
    })
    .then(cart => {
        app.listen(3000);
    })
    .catch(err => {
        console.log(err);
    })
