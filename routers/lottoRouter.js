import express from "express";
import { tickets, draws } from "../data.js";

const router = express.Router();

router.get("/tickets", (req, res) => {
  const userId = req.query.userId ? parseInt(req.query.userId) : null;
  if (userId) {
    const filtered = tickets.filter(t => t.userId === userId);
    return res.json(filtered);
  }
  res.json(tickets);
});


router.get("/tickets/:id", (req, res) => {
  const ticket = tickets.find(t => t.id === parseInt(req.params.id));
  ticket ? res.json(ticket) : res.status(404).send("Listić nije pronađen");
});


router.post("/tickets", (req, res) => {
  const { userId, numbers } = req.body;
  if (!userId || !Array.isArray(numbers) || numbers.length !== 7) {
    return res.status(400).json({ error: "Potrebni su userId i točno 7 brojeva" });
  }
  const newTicket = {
    id: tickets.length ? tickets[tickets.length-1].id + 1 : 1,
    userId,
    numbers,
    date: new Date().toISOString().split("T")[0]
  };
  tickets.push(newTicket);
  res.status(201).json(newTicket);
});


router.put("/tickets/:id", (req, res) => {
  const index = tickets.findIndex(t => t.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).send("Listić nije pronađen");
  const { userId, numbers, date } = req.body;
  if (!userId || !Array.isArray(numbers) || numbers.length !== 7) {
    return res.status(400).json({ error: "Potrebni su userId i točno 7 brojeva" });
  }
  tickets[index] = { id: parseInt(req.params.id), userId, numbers, date: date || new Date().toISOString().split("T")[0] };
  res.json(tickets[index]);
});


router.patch("/tickets/:id", (req, res) => {
  const ticket = tickets.find(t => t.id === parseInt(req.params.id));
  if (!ticket) return res.status(404).send("Listić nije pronađen");
  if (req.body.numbers) {
    if (!Array.isArray(req.body.numbers) || req.body.numbers.length !== 7)
      return res.status(400).json({ error: "numbers mora biti array od 7 brojeva" });
  }
  Object.assign(ticket, req.body);
  res.json(ticket);
});


router.delete("/tickets/:id", (req, res) => {
  const index = tickets.findIndex(t => t.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).send("Listić nije pronađen");
  tickets.splice(index, 1);
  res.sendStatus(204);
});


router.get("/draws", (req, res) => res.json(draws));

router.post("/draws", (req, res) => {
  const numbers = [];
  while (numbers.length < 7) {
    const n = Math.floor(Math.random() * 45) + 1;
    if (!numbers.includes(n)) numbers.push(n);
  }
  const newDraw = {
    id: draws.length ? draws[draws.length-1].id + 1 : 1,
    drawDate: new Date().toISOString().split("T")[0],
    winningNumbers: numbers
  };
  draws.push(newDraw);
  res.status(201).json(newDraw);
});


router.get("/check/:ticketId/:drawId", (req, res) => {
  const ticket = tickets.find(t => t.id === parseInt(req.params.ticketId));
  const draw = draws.find(d => d.id === parseInt(req.params.drawId));
  if (!ticket || !draw) return res.status(404).send("Listić ili izvlačenje nisu pronađeni");
  const matched = ticket.numbers.filter(n => draw.winningNumbers.includes(n));
  res.json({ matched, count: matched.length });
});

export default router;
