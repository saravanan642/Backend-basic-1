require("dotenv").config({ quiet: true })
const Listen = require("./config/listen")
const Database =require("./config/db")
const Express = require("express")
const { default: mongoose } = require("mongoose")
const app = Express()
const port = process.env.PORT
app.listen(port, () => {
    console.log("port successfully runninng ", port)
}
)
Listen(app)
Database(mongoose)
