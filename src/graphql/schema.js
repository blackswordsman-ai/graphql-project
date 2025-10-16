const userTypes = require("./typeDefs/userTyeps");
const userResolver =require("./resolvers/userResolver");

const typeDefs =[userTypes];
const resolvers =[userResolver];

module.exports = {
    typeDefs,
    resolvers
}