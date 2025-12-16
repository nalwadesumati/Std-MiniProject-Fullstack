const cl = console.log;

// cl("hello nodejs")

// function add(n1, n2) {
//     return (n1 + n2)
// }
// cl(add(40, 30))





//WE CAN INSTALL HTTP MODULE
// const http = require('http')
const express = require('express');
const cors = require('cors')
// const cors = require('cors')

///creating application by using express
const app = express()
app.use(cors());
app.use(express.json())

const users = [
    {
        fname: "Tony",
        lname: "Stark",
        email: "tony@gmail.com",
        contact: "123652892",
        stdId: 32
    },

]


const PORT = 3000;

app.listen(PORT, () => {
    cl(`application is running on PORT ${PORT}`)
})

app.get('/api/users', (req, res) => {
    res.status(200).json(users)

})


app.get('/api/users/:id', (req, res) => {
    let id = Number(req.params.id)
    let userObj = users.find((u) => u.stdId === id)
    if (!userObj) {
        res.status(404).json({
            success: false,
            error: {
                code: `USER NOT FOUND`,
                massage: `User with id ${id} not found!!`
            }
        })
    }

    res.status(200).json(userObj)
})

app.post('/api/users', (req, res) => {
    const { fname, lname, email, contact } = req.body;

    if (!fname || !lname || !email || !contact) {
        return res.status(400).json({
            success: false,
            message: "All fields are required"
        });
    }
    const randomNumber = getRandomTwoDigitNumber();
    let stdId = randomNumber

    function getRandomTwoDigitNumber() {
        return Math.floor(Math.random() * 90) + 10;
    }

    const newUser = {
        fname,
        lname,
        email,
        contact,
        stdId
    };

    users.push(newUser);

    res.status(201).json({
        success: true,
    });
});

app.put('/api/users/:id', (req, res) => {
    const { fname, lname, email, contact, stdId } = req.body;

    if (!fname || !lname || !email || !contact) {
        return res.status(400).json({
            success: false,
            message: "All fields are required"
        });
    }

    const userIndex = users.findIndex((id) => stdId === id.stdId)

    if (userIndex === -1) {
        return res.status(404).json({
            success: false,
            message: `User with id  ${stdId} not found`
        })
    }

    users[userIndex] = {
        ...users[userIndex],
        fname,
        lname,
        email,
        contact
    }

    res.status(200).json({
        success: true,
    });
});

app.delete('/api/users/:id', (req, res) => {
    const stdId = Number(req.params.id);

    const userIndex = users.findIndex(user => user.stdId === stdId);

    if (userIndex === -1) {
        return res.status(404).json({
            success: false,
            message: `User with id ${stdId} not found`
        });
    }

    users.splice(userIndex, 1);

    res.status(200).json({
        success: true,
        message: "User deleted successfully"
    });
});

