import express from 'express';
import planetsController from '../controllers/planets_controller.js';

const router = express.Router();

router.get('/:planetId', planetsController.onePlanet);

// GET all planets at root
router.get('/', planetsController.allPlanets);

export default router;