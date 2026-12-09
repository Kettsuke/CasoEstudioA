const express = require("express");
const path = require("path");
const app = express();
app.use(
    express.static(
        path.join(__dirname, "..")
    )
);
app.get("/", (req, res) => {
    res.sendFile(
        path.join(
            __dirname,
            "../Vista/HTML/index.html"
        )
    );
});
const PORT = 3000;
app.listen(PORT, () => {
    console.log(
        `Servidor iniciado en http://localhost:${PORT}`
    );
});
