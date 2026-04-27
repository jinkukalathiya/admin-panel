const express = require('express');

const port = 9000;

const db = require('./config/db');

const app = express();

const path = require('path');

app.set('view engine', 'ejs');

app.use(express.urlencoded());

app.use(express.static('public'));

app.use('/upload',express.static(path.join(__dirname, 'assets/uploads')));

app.use('/', require('./routes/adminRoutes'));

app.listen(port, (err) => {
    if(err){
        console.log(err);
    }
    else{
        console.log(`Server Running on port : ${port}`);
        console.log("http://localhost:9000/");
    }
})