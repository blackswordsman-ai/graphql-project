const User = require("../../models/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const pubsub = require("../../pubsub");

const USER_CREATED = "USER_CREATED";

// resolver is a function in grapql
const userResolver = {
  Query: {
    // getUser: () => {
    //     return  {
    //         name:"Static User"
    //     };
    // },
    // users: async (_,__,{user}) => {
    //     console.log(user);
    //     if(!user)throw new Error("Authentication required");
            
    //   return await User.find().sort({ createdAt: -1 });
    // },
    // user: async (_, { id },{user}) => {
    //     if(!user)throw new Error("Authentication required");
    //   return await User.findById(id);
    // },

      users: async() => await User.find()
  },


  Mutation: {
    // createUser: (_,{name}) => {
    //     console.log(name);

    //    return {
    //     name

    //    };

    // }

  //   registerUser: async (_, { name, email, password }) => {
  //     const exsist = await User.findOne({ email });
  //     if (exsist) {
  //       throw new Error("User with this email already registered");
  //     }
  //     const hashPassword = await bcrypt.hash(password, 10);
  //     const newUser = new User({ name, email, password: hashPassword });
  //     await newUser.save();

  //     const token = jwt.sign(
  //       { user: newUser.id },
  //       process.env.JWT_SECRET,
  //       {
  //         expiresIn: "1d",
  //       },
  //     );
  //     return { token, user: newUser };
  //   },
  //   loginUser: async (_, { email, password }) => {
  //     const user = await User.findOne({ email });
  //     if (!user) {
  //       throw new Error("User not found, please register");
  //     }
      
  //    const isMatch = await bcrypt.compare(password, user.password);
  //     if (!isMatch) {
  //       throw new Error("Invalid credentials");
  //     }

  //     const token = jwt.sign(
  //       { userId: user.id },
  //       process.env.JWT_SECRET,
  //       {
  //         expiresIn: "1d",
  //       },
       
  //     );

  //    return {  user,
  // token };
  //   },
    // updateUser: async (_, { id, name, email }) => {
    //   const update = {};
    //   if (name !== undefined) update.name = name;
    //   if (email !== undefined) {
    //     const exsist = await User.findOne({ email, _id: { $ne: id } });
    //     if (exsist) {
    //       return {
    //         success: false,
    //         message: "User with this email already exists",
    //         user: name,
    //       };
    //     }
    //     update.email = email;
    //   }
    //   return await User.findByIdAndUpdate(id, update, { new: true });
    // },
    // deleteUser: async (_, {id}) => {
    //   const res = await User.findByIdAndDelete(id);
    //   return !!res;
    // },
  
     createUser:async(_,{name,email})=>{
     const user =  new User({name,email})
     await user.save();

     await pubsub.publish(USER_CREATED,{userCreated:user})
      return user;
     }
  
  },

  Subscription: {
    userCreated: {
      subscribe: () =>pubsub.asyncIterableIterator([USER_CREATED])
    }
  }
};

module.exports = userResolver;
