import { connection } from "./database/mysql.js";

connection.connect((err) => {
  if (err) {
    console.log("Error connection to MYSQL:", err);
    return;
  }
  console.log("Connection to MYSQl");
});

// for (let i = 0; i < 100; i++) {
//   console.log("Hello, world!", i);
// }
