const express = require('express');
const app = express();
const cors = require('cors');
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('users server is running');
})

const users = [
    {id : 1, name: 'Saif', email: 'saifurrahman@gmail.com'},
    {id : 2, name: 'Mamun', email: 'abdullahalmamun@gmail.com'},
    {id : 3, name: 'Nazim', email: 'nazimuddin@gmail.com'},
    {id : 4, name: 'Sagor', email: 'mdsagor@gmail.com'}
]
const pets = [
    {id : 1, name: 'Dog', email: 'dog@gmail.com'},
    {id : 2, name: 'Cat', email: 'cat@gmail.com'},
    {id : 3, name: 'tommy', email: 'tommy@gmail.com'},
    {id : 4, name: 'cokros', email: 'cokros@gmail.com'}
]

app.get('/users', (req, res)=> {
    res.send(users);
})

app.get('/pets', (req, res) => {
    res.send(pets)
})


app.post('/pets', (req, res)=> {
    console.log('pet post method');
    console.log(req.body);
    const newPet = req.body;
    newPet.id = pets.length + 1
    res.send(newPet);
})

app.post('/users', (req, res) => {
    console.log('user post method');
    console.log(req.body);
    const newUser = req.body;
    newUser.id = users.length + 1;
    res.send(newUser);
})


app.listen(port, ()=> {
    console.log(`user server running on port ${port}`);
}) 