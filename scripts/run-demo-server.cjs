process.env.PORT = process.env.PORT || "3335";
const { startServer } = require("../server");

startServer(Number(process.env.PORT));
