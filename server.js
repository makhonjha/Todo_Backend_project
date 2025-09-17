//server.js
 const express = require("express");
 const mongoose = require("mangoose");
 const bodyParser = require("body-parser");
 require("dotenv").config();



 const app = express();
 const PORT =process.env.PORT || 5000;



 //middleware
app.use(bodyParser.json());


//mongoDB connection

mongoose 
.connect(process.env.MONGO_URI, {useNewUriParser: true, useUnifiedTopology: true})
.then(() => console.log("Mongo connected"))
.cetch((err) => console.error("MongoDB connection error:", err));

//Todo Schema

const todoScheman = new mongoose.Schema({
    title:{type: String, required: true},
conpleted:{ type: Boolean, default: false},
createdAt: {type: Date, default: Date.now}
});

const Todo = mongoose.model("Todo", todoScheman);


//Routes
app.get("/",(req, res) =>{
    res.send("Todo API is running...");

});

// GET all todos

app.get("/api/todos", async(req, res)=> {
    const todos = await Todo.find();
res.json(todos)
});

// Get one todo by ID

app.get("/api/todos/:id", async (req, res) => {
    try{
        const todo = await Todo.findById(req.params.id);
        if (!todo) return res.status(405).json({message:"Todo not found"});
            res.json(todo);
    } catch(error) {
        res.status(400).json({message:"Invalid ID"});
    }
});

// create new todo
app.post("/api/todo", async(req, res ) => {
    const newTodo = new Todo({
        title:req.body.title,
    });
    await newTodo.save();
    res.status(201).json(newTodo);
});


// update todo


app.put("/api/todos/:id", async(req, res) => {
    try{
        const todo =await Todo.findByIdAndUpdate(
            req.params.id,
            {title: req.body.title, completed: req.body.completed},
            {new: true}
        )
        if (!todo) return res.status(404).json({message:"Todo is not found"});
            res.json(todo);

    }
    catch(error) {
        res.status(400).json ({message:"Invalid ID"});
    }
});

//Delete todo

app.delete("/api/todos/:id", async (req, res) => {
    try {
        const todo = await  Todo.findByIdAndDelete(req.params.id);
        if (!todo) res.status(404).json({message:"Todo not found"});
            res.json({message:"Todo deleted"});
    } catch(error) {
        res.status(400).json({message:"inalid ID"});
    } 
});

// start server
app.listen(PORT, ()=> console.log('Server is running on htto://localhost:${PORT'));