import { Router } from "express";
import {allGamesController, saveGamesController, getSlugController} from "../controller/games.controller.js";
import { validate } from "../middleware/validate.js";

const router = Router()
router.get("/", allGamesController)
router.get("/:slug", getSlugController)
router.post("/", validate, saveGamesController)

export default router