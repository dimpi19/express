const express = require("express");
const app = express();

app.set("view engine", "ejs")

app.use(express.urlencoded());

var student = [
    {
        id: 1,
        name: "dimpal"
    },
    {
        id: 2,
        name: "Khushi"
    }
]

app.get("/", (req, res) => {
    // res.send("Home Page")
    res.render("home", { student })
})

// app.get("/delete", (req, res) => {
//     const id = req.query.id;
//     const ans = student.filter((el, i) => {
//         return el.id != id;
//     });
//     student = ans;
//     res.redirect("/")
// })
app.get("/delete", (req, res) => {
    const id = Number(req.query.id);
    const ans = student.filter(el => el.id !== id);
    student = ans
    res.redirect("/");
});


app.get("/edit", (req, res) => {
    const id = req.query.id;
    const ans = student.find((el) => {
        return el.id == id;
    });
    res.render("Form", { ans })
})

app.post("/editData", (req, res) => {
    const { id, name } = req.body;

    const updatedStudent = { id: Number(id), name };
    student = student.filter(el => el.id != id);

    student.push(updatedStudent);

    res.redirect("/");
});

app.post("/insertData", (req, res) => {
    const { id, name } = req.body
    const obj = { id: student.length + 1, name }
    student.push(obj)
    res.redirect("/")
})

app.listen(4000, () => {
    console.log("server listen");
})