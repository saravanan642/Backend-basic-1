require("dotenv").config( {quiet:true})
const Express = require ("express")
const app = Express()
const port = process.env.PORT
app.listen(port ,()=>{
console.log("port successfully runninng ", port)
}

)

