import express from "express";
import bodyParser from "body-parser";

const app = express();
const port = 3000;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

let quiz = [
{continents: "Africa", country: "Nigeria" },
{continents: "Asia", country: "China" },
{continents: "Europe", country: "France" },
{continents: "North America", country: "The Bahamas" },
{continents: "South America", country: "Brazil" },
{continents: "Oceania", country: "Australia" },
{continents: "Africa", country: "Senegal" },
{continents: "Asia", country: "Iran" },
{continents: "Europe", country: "Sweden" },
{continents: "North America", country: "Panama" },
{continents: "South America", country: "Chile" },
{continents: "Oceania", country: "Ghana" },
{continents: "Asia", country: "India" },
{continents: "Europe", country: "Italy" },
];

let correctScore = 0
let currentQuestion ={};


async function nextQuestion() {
  const randomContinent = quiz[Math.floor(Math.random() * quiz.length)];

  currentQuestion = randomContinent;
}





app.get("/", async (req, res) => {
  correctScore = 0
  await nextQuestion();
  res.render("index.ejs", {question: currentQuestion});
});



app.post("/submit", async (req, res) => {
  if (!currentQuestion.continents) {
    return res.redirect("/"); // redirect if currentQuestion is empty
  }

  let answer = (req.body.answer || "").trim().toLowerCase();
  let correctAnswer = (currentQuestion.continents || "").toLowerCase();
  let isCorrect = answer === correctAnswer;
  
  if (isCorrect) correctScore++;
  await nextQuestion();

  res.render("index.ejs", {
    question: currentQuestion,
    wasCorrect: isCorrect,
    totalScore: correctScore,
  });
});

















app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
