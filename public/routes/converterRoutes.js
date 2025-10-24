import express from 'express';
import { convertDistance, compareAll } from '../../controllers/converterController.js';

const router = express.Router();

router.get('/convert', convertDistance);
router.get('/compare', compareAll);

export default router;
