import { Router } from "express";
import * as leaderboardController from "../controllers/leaderboardController";

const router = Router();

router.get("/", leaderboardController.list);

export default router;
