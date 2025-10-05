exports.createBlog = (req, res) => {
  const { title, content, author } = req.body;

  if (!title || !content || !author) {
    return res.status(400).json({ message: "All fields are required." });
  }

  res.status(201).json({
    Response: "Blog created successfully",
    blog: { title, content, author },
  });
};

exports.allBlogs = (req, res) => {
  res.status(200).json({
    Response: "All blogs fetched successfully",
    blogs: [
      {
        title: "Blog 1",
        content:
          "Hello My Name is Abu Sayeed. I am aspiring to be a MERN Stack Developer.",
        author: "Abu Sayeed",
      },
      {
        title: "Blog 2",
        content:
          "Hello My Name is Jasim Uddin. I am aspiring to be a Successful Businessman.",
        author: "Jasim Uddin",
      },
      {
        title: "Blog 3",
        content:
          "Hello My Name is Riyad Nahin. I am a Software Engineer in a multinational company.",
        author: "Riyad Nahin",
      },
      {
        title: "Blog 4",
        content:
          "Hello My Name is Abdullah Faisal. I am a SQA Trainee in a reputed IT firm.",
        author: "Abdullah Faisal",
      },
      {
        title: "Blog 5",
        content:
          "Hello My Name is Asifuzzaman. I am currently an Intern at InfoTech.LTD.",
        author: "Asifuzzaman",
      },
    ],
  });
};

exports.singleBlogID = (req, res) => {
  const { id } = req.params;

  if (isNaN(id) || id < 1) {
    return res
      .status(400)
      .json({ message: "Invalid blog ID. Please provide a valid numeric ID." });
  }

  const blog = {
    title: `Blog ID:${id}`,
    content: `Hello My Name is Abu Sayeed. This is the content of blog ID:${id}. I am aspiring to be a MERN Stack Developer.`,
  };

  res.status(200).json({
    Response: `Blog ${id} fetched successfully`,
    blog,
  });
};

exports.updateBlog = (req, res) => {
  const { id } = req.params;
  const { title, content } = req.body;
  if (isNaN(id) || id < 1) {
    return res
      .status(400)
      .json({ message: "Invalid blog ID. Please provide a valid numeric ID." });
  }

  if (!title || !content) {
    return res.status(400).json({ message: "All fields are required." });
  }

  res.status(200).json({
    Response: `Blog ${id} updated successfully`,
    blog: { id, title, content },
  });
};

exports.deleteBlog = (req, res) => {
  const { id } = req.params;
  if (isNaN(id) || id < 1) {
    return res
      .status(400)
      .json({ message: "Invalid blog ID. Please provide a valid numeric ID." });
  }

  res.status(200).json({
    Response: `Blog ${id} deleted successfully`,
  });
};
