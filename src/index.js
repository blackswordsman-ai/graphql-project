require('dotenv').config();
const connectDB= require("./config/db");
console.log("MONGO_URI loaded:", process.env.MONGO_URI);


const createApp = require('./app');


const PORT = process.env.PORT || 5000;



(async () => {
    await connectDB();
   const app = await createApp()
    app.listen(PORT, () =>{
        console.log(`Server is Running on http://localhost:${PORT}/graphql`);
        
    })
})();