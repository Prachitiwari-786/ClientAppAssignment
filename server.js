//dependencies

const express = require('express'); // load the express js framework
const bodyParser = require('body-parser');//middle ware request body -json
const cors = require('cors');//middle ware to allow the cross origin access(front end 4200<->back end 3000)
const mysql = require('mysql2');// node package to connect the mysql db

const app = express();
const port = 3000;
app.use(cors());//defining the cors for the application
app.use(bodyParser.json());// pareses the json in HTTP request body

//establish connnection with the db
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'root',
    database: 'client_db'
});

//verify the connectivity
db.connect(err => {
    if (err) {
        console.error('connection failed check the db details ', err)
    }
    else {
        console.log('connection is done with the mysql database')
    }
});

//response statement to check the express hitting the db or not
app.listen(port, () => { console.log('server port is up on 3000') })

//Registering CLient
app.post('/addClient', (req, res) => {
    const { name,
        email,
        address,
        password } = req.body
    const sql = 'INSERT INTO client_master (name, email, address, password) VALUES (?, ?, ?, ?)';
    /**if (!email || email.trim() === '') {
        return res.status(400).json({ error: 'Email is required' });
    }*/
    db.query(sql, [name,
        email,
        address,
        password], (err, result) => {
            if (err) {
                console.error('Error in adding the client', err);
                res.status(500).json({ error: 'An error occured' })
            }
            else {
                console.log("successfully registered")
                res.status(200).json({ message: 'Client added successfully' });
            }
        })
})


