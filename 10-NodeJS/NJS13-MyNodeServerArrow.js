
const myhttp = require("http");
const myserver = myhttp.createServer((req,res)=>{
    res.end("helo fromm server is running : : RAM")
});
myserver.listen(9000,"127.0.0.1",()=>{
    console.log("hello from the server is running on port 9000 ccc:ram")
});