//load package
const express=require('express');
const mongoose =require('mongoose');
const cors=require('cors');

//create express app
const app=express();
app.use(express.json());
app.use(cors());

//database connect
mongoose.connect("mongodb://127.0.0.1:27017/bit")
.then(() => console.log("BIT MongoDB connected"))
.catch(err => console.log("connection error:",err));

//model+schema
const Person=mongoose.model( "Person",new  mongoose.Schema({name:String,age:Number,department:String,email:String,number:Number}),"students");

//read route
app.get("/",async(_req,res)=>{
    try{
         const people=await Person.find().sort({name:1});
         res.json(people);
    }
    catch(e){
     res.status(500).json({error:e.error});
    }
});

//create route
app.post("/",async (req,res)=>
{
    try{
    const people=await Person.create({
        name:req.body.name,
        age:Number(req.body.age),
        department:req.body.department,
        email:req.body.email,
        number:Number(req.body.number)
    });
    res.status(201).json(people);
    }
    catch{
 res.status(400).json({error:e.error});
    }
});


//update one (PUT request)
//When user send a PUT request  to "http://localhost:4000/:id"
//Example : PUT http://localhost:4000/65a34c...  with body {name:"Raghul",age:30}
// ->Find that person by ID in mongoDB and update their data
app.put("/:id", async(req,res) => {
  try{
    const updated =await Person.findByIdAndUpdate(
      req.params.id,//take the id from url
      {name:req.body.name,age:Number(req.body.age)},//new data
      {new:true}//option->return the updated document,not old one
    );
    if (!updated) 
      return res.status(404).json({error:"Not Found"});

    res.json(updated);//send updated person back
  }catch(e){
    res.status(400).json({error:e.message});
  }
});


//DELETE one (DELETE request)
//When user sends DELETE "http://localhost:4000/:id"
//Example: DELETE "http://localhost:400065a34c..."
//->Find that person in mongoDB by id and remove them
app.delete("/:id", async(req,res)=>{
  try{
    const deleted=await Person.findByIdAndDelete(req.params.id);
    if (!deleted) 
      return res.status(404).json({error:"Not Found"});

    res.json({ok:true});
  }catch(e){
    res.status(400).json({error:e.message});//error handling
  }
})


//Tell Express to start listening on port 4000
app.listen(4000,()=>console.log("Server is running in http://localhost:4000"));