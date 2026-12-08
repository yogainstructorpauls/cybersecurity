import type { Request, Response } from "express";
import { createPlayer } from "../model/player.model.js";


export async function createPlayerController(req:Request, res: Response) {
    if(req.user?.id == undefined) {
        return
    }
    try {
        const player = await createPlayer(req.body, req.user?.id)
        if(!player) {
            res.status(500).json({msg:"Something went wrong"})
        }
       res.status(201).json({msg: "player created"})
    } catch (error) {
         return res.status(500).json({
            msg: "Database error"
        })
    }
}   