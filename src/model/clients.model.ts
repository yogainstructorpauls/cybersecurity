import db from "../config/db.js";
import generateUniqueId from 'generate-unique-id'; 
import jwt from "jsonwebtoken"
  

export async function registerClientsModel(username:string) {
  if(!process.env.JWT_SECRET) {
    return
  }
  const id = generateRandomIDs();
  const hash = jwt.sign({id: id, name: username}, process.env.JWT_SECRET)
  try {
    await db.query(`INSERT INTO api_clients ( id, name, api_key_hash) VALUES ($1, $2, $3)`, [id, username, hash]) 
    return id
  } catch (error) {
    console.log(error)
    return error
  } 
}

export async function validateClient(hash:string) {
  if(!process.env.JWT_SECRET) {
    return
  }

  const payload = jwt.verify(hash, process.env.JWT_SECRET) as {id:string}
  console.log(payload)

  try {
    const client = await db.query("SELECT id, name FROM api_clients WHERE id = $1", [payload.id])
    return client.rows[0] ?? null
  } catch (error) {
    console.log(error)
    return error
  }
 
}


function generateRandomIDs() {
  return Math.floor(Math.random() * 999999)
}