const listen = async (app) => {
    try {
        const port = process.env.PORT
        if (!app) {
            console.log("Express is missing ")
            return
        }
        if (!port) {
            console.log("port is missiging")
            return
        }
        app.listen(port, () => {
            console.log(`server is  running on port ${port}`);

        })

    } catch (err) {
        console.log("Error in the server to connected in failed")
    }
}
module.exports = listen