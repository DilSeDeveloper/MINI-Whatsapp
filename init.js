const mongoose=require("mongoose");
const Chat= require("./models/chat.js");

main().then(()=>{
    console.log("connection successful");
}).catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}

let chats= [{
    from:"Justin Beiber",
    to:"Luis Fonsi",
    msg:"Despacito...!",
    created_at: new Date()
},
{
    from:"Camilla Cabelo",
    to:"Shawn Mendes",
    msg:"I love it when you call me Senorita...!",
    created_at: new Date(),
},
{
    from:"Ed Sheran",
    to:"Arijit Singh",
    msg:"Sapphire...!",
    created_at: new Date(),
},
{
    from:"Bruno Mars",
    to:"Lady Gaga",
    msg:"If the world is ending i am gonna be next to you!",
    created_at: new Date(),
}]

Chat.insertMany(chats);