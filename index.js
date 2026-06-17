import e from "express";
import { collectionName,connection } from "./dbconfig.js";
const app = e();

app.use((req,res,next)=>{
  res.setHeader("Access-Control-Allow-Origin","*")
  res.setHeader("Access-Control-Allow-Methods","GET,POST,PUT,DELETE,OPTIONS")
  res.setHeader("Access-Control-Allow-Headers","Content-Type")

  if(req.method==="OPTIONS"){
    return res.sendStatus(204)
  }

  next()
})

app.use(e.json())

const addTask = async(req,res)=>{
  const db=await connection()
  const collection=await db.collection(collectionName)
  const result=await collection.insertOne(req.body)
  res.send({
    message: "Task added successfully",
    insertedId: result.insertedId
  })
}

const getTasks = async(req,res)=>{
  const db=await connection()
  const collection=await db.collection(collectionName)
  const tasks=await collection.find().toArray()
  res.send({
    message: "Tasks fetched successfully",
    data: tasks
  })
}

app.post("/add-task",addTask)
app.get("/tasks",getTasks)

app.post("/add-tsak",(req,res)=>{
  res.status(404).send({
    message: "Route not found. Use POST /add-task"
  })
})

app.get("/", (req, res) => {
  res.send({
    message: "basic API done",
    success: true
  })
})

app.listen(3200)
