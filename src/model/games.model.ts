import db from "../config/db.js";

type Games = {
    client_id: number,
    slug: Text,
    title: string,
    max_score: number
} 
export async function getAllGames() {
    try {
        const {rows} = await db.query("SELECT * FROM games")
        return rows
    } catch (error) {
        return "Database error"
    }
}
export async function saveGame(data:Games, client_id:string){
    try {
        const {rows} = await db.query("INSERT INTO games (client_id, slug, title, max_score) VALUES ($1, $2, $3, $4)", [client_id, data.slug, data.title, data.max_score ])
        return rows
    } catch (error) {
        console.log(error)
        return "Database error"
    }
}

export async function getSlug(slug:string) {
    try {
        const {rows} = await db.query("SELECT * FROM games WHERE slug = $1", [slug])
        return rows ?? null
    } catch (error) {
        console.log(error)
        return "Database error"
    }
}