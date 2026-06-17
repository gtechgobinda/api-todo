import e from "express";
import { ObjectId } from "mongodb";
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

const updateTask = async(req,res)=>{
  const { id } = req.params

  if(!ObjectId.isValid(id)){
    return res.status(400).send({
      message: "Invalid task id"
    })
  }

  const db=await connection()
  const collection=await db.collection(collectionName)
  const result=await collection.updateOne(
    { _id: new ObjectId(id) },
    { $set: req.body }
  )

  if(result.matchedCount===0){
    return res.status(404).send({
      message: "Task not found"
    })
  }

  res.send({
    message: "Task updated successfully",
    modifiedCount: result.modifiedCount
  })
}

const deleteTask = async(req,res)=>{
  const { id } = req.params

  if(!ObjectId.isValid(id)){
    return res.status(400).send({
      message: "Invalid task id"
    })
  }

  const db=await connection()
  const collection=await db.collection(collectionName)
  const result=await collection.deleteOne({
    _id: new ObjectId(id)
  })

  if(result.deletedCount===0){
    return res.status(404).send({
      message: "Task not found"
    })
  }

  res.send({
    message: "Task deleted successfully",
    deletedCount: result.deletedCount
  })
}

app.post("/add-task",addTask)
app.get("/tasks",getTasks)
app.put("/tasks/:id",updateTask)
app.delete("/tasks/:id",deleteTask)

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
