const express = require("express");
const {
  createNote,
  getAllNotes,
  getNoteById,
  updateNote,
  deleteNote,
} = require("../controllers/notesController");

const router = express.Router();

router.route("/notes").get(getAllNotes).post(createNote);
router.route("/notes/:id").get(getNoteById).put(updateNote).delete(deleteNote);

module.exports = router;
