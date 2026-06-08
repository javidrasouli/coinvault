const asyncErrorHandler = require("../middlewares/helpers/asyncErrorHandler");
const ErrorHandler = require("../utils/errorHandler");

let notes = [];
let nextId = 1;

exports.createNote = asyncErrorHandler(async (req, res, next) => {
  const { title, content } = req.body;
  if (!title) return next(new ErrorHandler("Title is required", 400));

  const note = { id: nextId++, title, content: content || "", createdAt: new Date(), updatedAt: new Date() };
  notes.push(note);

  res.status(201).json({ success: true, note });
});

exports.getAllNotes = asyncErrorHandler(async (req, res, next) => {
  res.status(200).json({ success: true, notes });
});

exports.getNoteById = asyncErrorHandler(async (req, res, next) => {
  const note = notes.find((n) => n.id === +req.params.id);
  if (!note) return next(new ErrorHandler("Note not found", 404));

  res.status(200).json({ success: true, note });
});

exports.updateNote = asyncErrorHandler(async (req, res, next) => {
  const note = notes.find((n) => n.id === +req.params.id);
  if (!note) return next(new ErrorHandler("Note not found", 404));

  const { title, content } = req.body;
  if (title !== undefined) note.title = title;
  if (content !== undefined) note.content = content;
  note.updatedAt = new Date();

  res.status(200).json({ success: true, note });
});

exports.deleteNote = asyncErrorHandler(async (req, res, next) => {
  const index = notes.findIndex((n) => n.id === +req.params.id);
  if (index === -1) return next(new ErrorHandler("Note not found", 404));

  notes.splice(index, 1);

  res.status(200).json({ success: true, message: "Note deleted" });
});
