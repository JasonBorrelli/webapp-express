import express from "express";
import { destroy, index, show, store, update } from "../controllers/gamesController.js";
import upload from "../middlewares/upload.js";
import { checkJwt, isOwner } from "../middlewares/auth.js";


const router = express.Router();

//Utilities

const sendError = (res, status, message) =>
  res.status(status).json({
    error: message, 
    status,
  })

  const isStringValid = value => typeof value === 'string' && value.trim() !== '';


// INDEX - lista dei giochi (Read)
router.get("/", index);

// SHOW - dettaglio di un gioco (Read)
router.get("/:id", show);

// STORE - crea un gioco (Create)
router.post("/", checkJwtwt, isOwner, upload.single('image'), store);

// UPDATE - modifica un gioco (Update)
router.patch("/:id", checkJwt, isOwner, upload.single('image'), update);

// DESTROY - elimina un gioco (Delete)
router.delete("/:id", checkJwt, isOwner, destroy);


export default router;