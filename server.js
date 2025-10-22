import express from "express";
import stringRoutes from "./routes/stringRoutes.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use("/strings", stringRoutes);

// Default route
app.get("/", (req, res) => {
  res.json({ message: "String Analyzer API - Stage 1" });
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

export default app;
