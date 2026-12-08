import rateLimit from "express-rate-limit";
import { writeLogger } from "../middleware/logger.js";



export const limit = rateLimit({
    windowMs: 1000 * 15 * 60,
    // ändra till produktion
    limit: 10,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    handler: (req: any, res: any, _next: any, options: any) => {
        // typ fel
        if(req.rateLimit?.used == undefined && req.rateLimit?.limit == undefined) {
            return
        }
        // loggar bara en gång
        if(req.rateLimit?.used >= req.rateLimit?.limit + 1 ) {
            writeLogger.write(
                JSON.stringify({
                    ip: req.ip,
                    method: req.method,
                    error: options.message
                }) + "\n"
            )
        }
        res.status(options.statusCode).json({error: options.message})
    }
})