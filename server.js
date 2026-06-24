
const express = require("express");
const PDFDocument = require("pdfkit");
const fs = require("fs");

const app = express();
app.use(express.json());
app.use(express.static("public"));

// fake payment (replace with YooKassa later)
app.post("/pay", (req, res) => {
  res.json({ success: true, paid: true });
});

// generate PDF
app.post("/generate", (req, res) => {
  const { name, job, skills } = req.body;

  const doc = new PDFDocument();
  const filePath = __dirname + "/public/resume.pdf";

  doc.pipe(fs.createWriteStream(filePath));

  doc.fontSize(20).text("RESUME");
  doc.moveDown();
  doc.fontSize(14).text("Name: " + name);
  doc.text("Job: " + job);
  doc.text("Skills: " + skills);

  doc.end();

  res.json({ url: "/resume.pdf" });
});

app.listen(3000, () => console.log("Server started on http://localhost:3000"));
