import express from "express";
import { destroy, index, show, store, update } from "../controllers/gamesController.js";
import upload from "../middlewares/upload.js";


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
router.post("/",upload.single('image') ,store);

// UPDATE - modifica un gioco (Update)
router.patch("/:id",upload.single('image'), update);

// DESTROY - elimina un gioco (Delete)
router.delete("/:id", destroy);


export default router;