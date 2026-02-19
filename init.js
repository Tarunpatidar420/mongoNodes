

const dns = require("dns");

dns.setServers(["8.8.8.8", "1.1.1.1"]);

const mongoose = require("mongoose");

const chat=require("./models/chat.js");

main()
.then(()=>{
console.log("connection successfull")
})
.catch((err)=>{
  console.log(err)
})

async function main() {
await mongoose.connect(
"mongodb+srv://tarun:tarun2805@cluster0.1tmk9h1.mongodb.net/fakewataspp?retryWrites=true&w=majority"
  );
}


let allchat=[
{from:"karan",to:"arjun",msg:"hello arjun",created_at:new Date(),},
{from:"maya",to:"shanti",msg:"hello shanti",created_at:new Date(),},
{from:"ram",to:"shyam",msg:"hello shyam",created_at:new Date(),},
];
chat.insertMany(allchat)
.then((res)=>{
  console.log("data insert",res);
  mongoose.connection.close();
})
.catch((err)=>{
  console.log(err)
})


