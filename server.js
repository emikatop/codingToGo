const express = require ('express') // imports the express module from node_modules
const app = express () // creates the server's object

app.get ('/', (req, res) => {
    res.send ('Hey Emi, gratuliere dir mit deine erste Serveranwendung. Hoffentlich, funktioniert es.')
})

app.listen (3000, () => {
    console.log('Server began to listen on port 3000')
})

// empty () mean the function doesn’t need any input to do it’s job