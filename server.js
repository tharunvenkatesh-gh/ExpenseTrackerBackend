const express = require('express')
const mongoose = require('mongoose')
const Expense = require('./schema.js');
const cors = require("cors");

const app = express();
const port = process.env.PORT || 5059;

app.use(express.json())
app.use(cors())

app.get("/", (req, res) => {
    res.json("Got da");
})

mongoose.connect(
    process.env.MONGO_URI || "mongodb+srv://tharun2006:tharun2006@cluster0.c7gqobg.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0",
    {
        useNewUrlParser: true,
        useUnifiedTopology: true
    }
)
.then(() => {
    console.log("Connected to mongoose");
})
.catch((error) => {
    console.log("Error in connecting to moongose:", error.message);
})

app.post("/post", async (req, res) => {
    try {
        const { title, amount } = req.body;
        if (!title || !amount) {
            return res.status(400).json({ message: "Title and amount are required" });
        }
        const NewExpense = new Expense({ title, amount })
        await NewExpense.save();
        res.json({ message: "Expense Created successfully", Expense: NewExpense });
    }
    catch (error) {
        res.status(500).send({ message: "Error creating in expense", error: error.message })
    }
})

app.get("/get", async (req, res) => {
    try {
        const data = await Expense.find();
        res.json({ message: "Data fetched successfully", data })
    } catch (error) {
        res.status(500).json({ message: "Error in fetching", error: error.message })
    }
})

app.delete("/delete/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const deletedExpense = await Expense.findByIdAndDelete(id);

        if (!deletedExpense) {
            return res.status(404).json({ message: "Expense not found" });
        }

        res.json({ message: "Expense deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting expense", error: error.message });
    }
});

app.listen(port, () => {
    console.log(`server is listening on ${port}`);
})
