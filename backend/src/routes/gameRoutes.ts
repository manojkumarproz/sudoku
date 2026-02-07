import { Router } from "express";
import * as gameController from "../controllers/gameController";
import { optionalAuth, requireAuth } from "../middleware/authMiddleware";

const router = Router();

router.get("/puzzle/:level", optionalAuth, gameController.getPuzzle);
router.get("/daily", optionalAuth, gameController.getDaily);
router.post("/progress", optionalAuth, gameController.saveProgress);
router.post("/complete", optionalAuth, gameController.complete);
router.get("/progress/:puzzleId", optionalAuth, gameController.getProgress);

export default router;
