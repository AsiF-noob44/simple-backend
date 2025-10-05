//! No gitignore Was Added due to Simplicity of the Project.
const { app, PORT } = require("./app");

app.listen(PORT, () => {
  console.log(
    `Server is running on http://localhost:${PORT}. Use Postman for API testing.`
  );
});
