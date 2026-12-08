import db from "../config/db.js"

interface Player {
    game_id: number,
    username: string
}

export async function createPlayer(data:Player, client_id:string) {
    try {
        const player =await db.query("INSERT INTO players(game_id, username, client_id) VALUES($1,$2, $3)", [data.game_id, data.username, client_id])
        return player ?? null
    } catch (error) {
        console.log(error)
        throw error
    }
}

export async function updatePlayer(data:Player, client_id:string) {
    try {
        const player =await db.query("UPDATE player SET username = $1 WHERE client_id = $1 ", [client_id, data.username])
        return player ?? null
    } catch (error) {
        console.log(error)
        throw error
    }
}