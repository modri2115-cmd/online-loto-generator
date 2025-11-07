import express from "express";
import lottoRouter from "./routers/lottoRouter.js";
import userRouter from "./routers/userRouter.js";

const app = express();
app.use(express.json());

app.use("/api/lotto", lottoRouter);
app.use("/api/users", userRouter);

app.get("/", (req, res) => res.send("Online Loto Generator API is running"));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
