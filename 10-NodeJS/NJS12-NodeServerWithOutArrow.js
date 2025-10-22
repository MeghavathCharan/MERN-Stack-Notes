const myhttp = require("http")

const myserver = myhttp.createServer(function(req,res){
    res.end("hello from ")
})

myserver.listen(9000,"127.0.0.1",function(){
    console.log("hello from server is running on port 9000 cccc : RAM")
})


// const myhttp = require("http")

// myhttp.createServer(function(req,res){
// res.end("hello from ")
// }).listen(9000,"127.0.0.1",function(){
// console.log("hello from server is running on port 9000 cccc : RAM")
// })