//dependencies

const express = require('express'); // load the express js framework
const bodyParser = require('body-parser');//middle ware request body -json
const cors = require('cors');//middle ware to allow the cross origin access(front end 4200<->back end 3000)
const mysql = require('mysql2');// node package to connect the mysql db
const bcrypt = require('bcrypt');

const app = express();
const port = 3000;
app.use(cors());//defining the cors for the application
app.use(bodyParser.json());// pareses the json in HTTP request body

//establish connnection with the db
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'root',
    database: 'client_management'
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
app.post('/addClient', async (req, res) => {
    const { name,
        email,
        address,
        password } = req.body
    //try {
    //const hashedPassword = await bcrypt.hash(password, saltRounds);
    bcrypt.hash(password, 10, (err, hash) => {
        const sql = 'INSERT INTO user_mast (name, email, address, password_hash) VALUES (?, ?, ?, ?)';
        /**if (!email || email.trim() === '') {
            return res.status(400).json({ error: 'Email is required' });
        }*/
        db.query(sql, [name,
            email,
            address,
            hash], (err, result) => {
                if (err) {
                    console.error('Error in adding the client', err);
                    res.status(500).json({ error: 'An error occured' })
                }
                else {
                    console.log("Client successfully registered")
                    res.status(200).json({ message: 'Client added successfully' });
                }
            })
    })
    //}
    //catch (error) {
    //res.status(500).json({ error: 'Error hashing password.' });
    // }
})


// user login logic
app.post('/checkcredentials', (req, res) => {

    const { email, password, ipAddress } = req.body;
    const sql = 'SELECT user_id, password_hash FROM user_mast WHERE email = ?';
    console.log("login sql :- " + sql);
    db.query(sql, [email], (err, results) => {
        if (err) {
            console.error('DB error:', err);
            return res.status(500).json({ success: false, message: 'Server error' });
        }
        if (results.length === 0) {
            logLoginAttempt(null, 'FAILURE', ipAddress);
            return res.status(401).json({ success: false, message: 'Invalid credentials' });
        }
        /*if (password !== results[0].password_hash) {
            logLoginAttempt(null, 'FAILURE', ipAddress);
            console.log("Invalid password");
            return res.status(401).json({ success: false, message: 'Invalid password' });
        }*/

        const user = results[0];
        bcrypt.compare(password, user.password_hash, (err, isMatch) => {
            if (err) {
                console.error('Bcrypt error:', err);
                return res.status(500).json({ success: false, message: 'Server error' });
            }
            const status = isMatch ? 'SUCCESS' : 'FAILURE';
            logLoginAttempt(user.user_id, status, (req.headers['x-forwarded-for'] || req.socket.remoteAddress));
            if (isMatch) {
                console.log("User loggedIn successfully");
                return res.json({ success: true, userId: user.user_id });
            } else {
                return res.status(401).json({ success: false, message: 'Invalid credentials' });
            }
        });
    });
});
function logLoginAttempt(userId, status, ipAddress) {
    const sql = 'INSERT INTO user_login (user_id, login_status, ip_address) VALUES (?, ?, ?)';
    db.query(sql, [userId, status, ipAddress], (err) => {
        if (err) console.error('Login log error:', err);
    });
}


// user meeting scheduler
app.post('/addMeeting', (req, res) => {
    //const email = sessionStorage.getItem('userEmail');
    const {email, topic_name, number_of_attendees, start_time, end_time } = req.body
    console.log("Received email:", email);
    console.log("Request body:", req.body);
    console.log("server.js request body :- "+ JSON.stringify(req.body));
    const sql = `INSERT INTO user_meeting (user_id, topic_name, number_of_attendees, start_time, end_time)
                 VALUES ((SELECT user_id FROM user_mast WHERE email = ?), ?, ?, ?, ?)`;
                 console.log("Meeting server.js sql :- " + sql);
    db.query(sql, [email, topic_name, number_of_attendees, start_time, end_time], (err, result) => {
        if (err) {
            console.error('Error in adding the meeting', err);
            res.status(500).json({ error: 'An error occured' })
        }
        else {
            console.log("Meeting successfully scheduled")
            res.status(200).json({ message: 'Meeting added successfully' });
        }
    }); 
});

//fetch meeting details
app.get('/getMeetings', (req, res) => {
    const email = sessionStorage.getItem('userEmail');
    const sql = `SELECT * FROM user_meeting WHERE user_id = (SELECT user_id FROM user_mast WHERE email = ?)`;
    db.query(sql, [email], (err, results) => {
        if (err) {
            console.error('Error fetching meetings', err);
            return res.status(500).json({ error: 'An error occurred' });
        }
        res.status(200).json(results);
    });
});