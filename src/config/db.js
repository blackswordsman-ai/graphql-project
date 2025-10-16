const mongoose = require("mongoose");


const connectDB = async () => {
  try {
   await mongoose.connect(process.env.MONGO_URI, {
        
        
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log("MongoDB Connection Success");
  } catch (err) {
    console.log("Db Connection Error", err.message);
    process.exit(1);
  }
}

module.exports = connectDB;
