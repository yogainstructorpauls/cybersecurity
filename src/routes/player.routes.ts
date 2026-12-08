import { Router } from "express";
import { createPlayerController } from "../controller/player.controller.js";
import { validate } from "../middleware/validate.js";

const router = Router()

router.post('/', validate, createPlayerController)

export default router;