import express, { response } from 'express';
import cors from 'cors';

const app = express()
const PORT = 4000;
app.listen(PORT, ()=>{console.log("server listening at port 4000")} )

app.use(cors(['http://localhost:5173']))
app.use(express.json());

app.get("/test", (req, res) => {
  res.json({ message: "From Test route" });
});