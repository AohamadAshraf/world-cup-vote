const express = require("express");
const basicAuth = require("express-basic-auth");

const app = express();

const users = [];

const adminUsername = "admin";
const adminPassword = "123456789";

app.use(express.json());

app.use(express.static("."));

app.use(
    "/users",
    basicAuth({
        users: {
            [adminUsername]: adminPassword
        },
        challenge: true
    })
);

app.post("/register", (req, res) => {

    const user = req.body;

    users.push(user);

    console.log("مستخدم جديد:");
    console.log(user);

    res.json({
        message: "تم حفظ الحساب"
    });

});

app.get("/users", (req, res) => {

    res.json(users);

});

app.listen(3000, () => {

    console.log("🔥 محمد - النسخة الجديدة شغالة");

});