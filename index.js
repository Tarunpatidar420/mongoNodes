const dns = require("dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);

const mongoose = require("mongoose");
const ex=require("express");
const app=ex();
const port=3000;
const path=require("path");

const methodOverride=require("method-override");
app.use(methodOverride("_method"));

app.use(ex.urlencoded({extended:true}));
app.use(ex.json());
app.set("views",path.join(__dirname,"views"));
app.use(ex.static(path.join(__dirname,"/public/css")));
app.use(ex.static("public"));
app.set("view engine","ejs");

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
)
}

app.get("/chats",async(req,res)=>{
  let mychat=await chat.find();
  res.render("index.ejs",{mychat})
})

app.get("/chat/new",(req,res)=>{
  res.render("new.ejs")
})
//new chat create
app.post("/chats",(req,res)=>{
  let {from ,to ,msg}=req.body;
  let newchat=new chat({
    from:from,
    to:to,
    msg:msg,
    created_at:new Date(),
  })
  newchat.save()
  .then((result)=>{
    console.log("new chat",result)
  })
  .catch((err)=>{
    console.log(err)
  })
  res.redirect("/chats")
})
//edit msg
app.get("/chats/:id/edit",async(req,res)=>{
  let {id}=req.params;
  let mychat=await chat.findById(id)
  res.render("edit.ejs",{mychat})
})
//update msg
app.put("/chats/:id",async(req,res)=>{
  let{id}=req.params;
  let{msg:newMsg}=req.body;
  let updatechat=await chat.findByIdAndUpdate(
    id,
    {msg:newMsg},
    {runvalidator:true,new:true},
  )
  res.redirect("/chats")
})

//destroy chat
app.delete("/chats/:id",async(req,res)=>{
  let{id}=req.params;
  let deletechat=await chat.findByIdAndDelete(id);
  res.redirect("/chats")
})
app.listen(port,()=>{
  console.log(`app is listen at ${port}`)
})

  


