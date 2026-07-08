const cors = require('cors') // imports the cors module from node_modules
const express = require ('express') // imports the express module from node_modules
const app = express () // creates the server's object

app.use(cors({
    origin: ['http://localhost:5500',
            'http://127.0.0.1:5500']
})) // allows the server to accept requests from the specified origins, bc by default its prohibited.

app.use (express.json()) // allows the server to parse incoming JSON data in the request body.

app.get ('/', (req, res) => {
    res.send ('Hey Emi, gratuliere dir mit deine erste Serveranwendung. Hoffentlich, funktioniert es.')
})

app.get ('/about', (req, res) => {
    res.send ('Second try, das ist die about Seite. Hoffentlich, funktioniert es auch.')
}) 

/* basically, if the requested method and path 
match the route described in server.js, 
the server will build a response.
*/

app.get ('/coffee', (req, res) => {
    res.send ('Coffee is the best drink in the world. I love it.')
})


app.get ('/coffees', (req, res) => {
    res.json ({name: 'We only have Cappuccino - becaues everything else is rarely requested.'})
})

/*
Браузер відкрив localhost:3000/coffees
→ GET запит прийшов на сервер
→ співпав з route app.get('/coffees')
→ сервер побудував відповідь res.json()
→ браузер отримав JSON
*/

app.get ('/coffeeMenu/:id', (req, res) => {
    const id = Number(req.params.id)

    const coffeeMenu = [ // масив об'єктів, що містить інформацію про каву
        {
            id: 1,
            name: 'Cappuccino',
            price: 70
        },
        {
            id: 2,
            name: 'Latte',
            price: 85
        }
    ]

    const requestedCoffee = coffeeMenu.find((coffeeType) => coffeeType.id === id) // coffeeType is a parameter that represents each object in the coffee array.
    res.json(requestedCoffee)
})

app.post ('/contact', (req, res) => {
    const { name, message } = req.body

    console.log('Contacts recieved', { name, message })
    res.json ({message: 'Thank you for your message!'})
})
app.listen (3000, () => {
    console.log('Server began to listen on port 3000')
})

// empty () mean the function doesn’t need any input to do it’s job