const app = require('./src/app');
const connectToDB = require('./src/config/database');

connectToDB();

app.listen(process.env.PORT,()=>{
    console.log("Server is running on port no. "+process.env.PORT);
})