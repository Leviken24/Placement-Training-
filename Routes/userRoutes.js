import express from 'express';
import { createUser } from './Controllers/userController.js';

const router = express.Router();

//create the uses
router.post("/create-user",createUser );
