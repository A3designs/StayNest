// import the json-server 
const jsonServer = require('json-server');
// create a server using json-server
const server = jsonServer.create();
// enable route to db.json file
const router = jsonServer.router('db.json');
// create middlewares used by json-server
const middlewares = jsonServer.defaults();
// port
const PORT = 3000;

// use the middlewares and router in the server
server.use(middlewares);
server.use(router);

// start the server and listen on the specified port
server.listen(PORT,()=>{
    console.log(`JSON Server is running on port ${PORT}`);
});
