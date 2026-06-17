import { MongoClient } from "mongodb";
const url ="mongodb+srv://gobindatechwens:gobindatechwens@cluster0.01o1tqk.mongodb.net/?appName=Cluster0";
const dbName="node-project";
export const collectionName="todo"
const client=new MongoClient(url);
export const connection=async()=>{
  const connect=await client.connect();
  return connect.db(dbName)
}
