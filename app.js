require('dotenv').config();

const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');

const connectDB = require('./config/db');

const authRoutes =
    require('./routes/authRoutes');

const dashboardRoutes =
    require('./routes/dashboardRoutes');

const app = express();

connectDB();

app.use(express.urlencoded({
    extended: true
}));

app.use(express.json());

app.use(cookieParser());

app.set('view engine', 'ejs');

app.set(
    'views',
    path.join(__dirname, 'views')
);

app.use(express.static('public'));

app.use('/', authRoutes);

app.use('/dashboard', dashboardRoutes);

app.get('/', (req, res) => {
    res.redirect('/login');
});

const PORT =
    process.env.PORT || 3000;

app.listen(PORT, () => {

    console.log(
        `Server running on port ${PORT}`
    );
});