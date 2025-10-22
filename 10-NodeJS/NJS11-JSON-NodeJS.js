const myfs = require("fs")
const boiData ={
    name:"rajesh",
    age : "22",
    skill : "nodeJS programmer"
}
console.log(boiData)
var myData = JSON.stringify(boiData)
myfs.writeFile("myjsondata9.json",myData,(err)=>{
    console.log("Process Completed")
})