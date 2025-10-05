const express = require("express");
const blogController = require("../controllers/blogController");
const route = express.Router();

route.post("/create", blogController.createBlog);

// To use this route go to http://localhost:3000/api/blogs/create
// Use POST method and send JSON body { "title": "My Blog", "content": "Hello My Name is Abu Sayeed. I am aspiring to be a MERN Stack Developer.", "author": "Abu Sayeed" }

route.get("/", blogController.allBlogs); // To Fetch All Blogs

route.get("/:id", blogController.singleBlogID);
// To use this route go to http://localhost:3000/api/blogs/:id
// Use GET method and replace :id with any number like 1, 2, 3 etc.

route.put("/update/:id", blogController.updateBlog);
// To use this route go to http://localhost:3000/api/blogs/update/:id
// Use PUT method and replace :id with any number like 1, 2, 3 etc.
// Send JSON body { "title": "Asif's Blog Updated", "content": "Blog Content has been Updated. Now I want to go Abroad First." }

route.delete("/delete/:id", blogController.deleteBlog);
// To use this route go to http://localhost:3000/api/blogs/delete/:id
// Use DELETE method and replace :id with any number like 1, 2, 3 etc.

module.exports = route;
