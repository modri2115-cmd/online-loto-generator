import express from "express";
import { users, tickets } from "../data.js";

const router = express.Router();


router.get("/", (req, res) => res.json(users));


router.get("/:id", (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));
  user ? res.json(user) : res.status(404).send("Korisnik nije pronađen");
});


router.post("/", (req, res) => {
  const { name, email } = req.body;
  if (!name || !email) return res.status(400).json({ error: "name i email su obavezni" });
  const newUser = { id: users.length ? users[users.length-1].id + 1 : 1, name, email };
  users.push(newUser);
  res.status(201).json(newUser);
});


router.get("/:id/tickets", (req, res) => {
  const userId = parseInt(req.params.id);
  const userTickets = tickets.filter(t => t.userId === userId);
  res.json(userTickets);
});

export default router;
