const Blog = require('../model/blogModel');

// ✅ Get All Blogs
exports.getAllBlogs = async (req, res) => {
  try {
    const blogs = await Blog.findAll();
    res.json(blogs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ✅ Get Blog by ID
exports.getBlogById = async (req, res) => {
  try {
    const blog = await Blog.findByPk(req.params.id);
    if (!blog) return res.status(404).json({ message: 'Not Found' });
    res.json(blog);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ✅ Create Blog
exports.createBlog = async (req, res) => {
  try {
    const { name, email } = req.body;
    const newBlog = await Blog.create({ name, email });
    res.status(201).json({ message: 'Blog Created', data: newBlog });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ✅ Update Blog
exports.updateBlog = async (req, res) => {
  try {
    const { name, email } = req.body;
    const blog = await Blog.findByPk(req.params.id);
    if (!blog) return res.status(404).json({ message: 'Not Found' });

    blog.name = name;
    blog.email = email;
    await blog.save();

    res.json({ message: 'Blog Updated', data: blog });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ✅ Delete Blog
exports.deleteBlog = async (req, res) => {
  try {
    const blog = await Blog.findByPk(req.params.id);
    if (!blog) return res.status(404).json({ message: 'Not Found' });

    await blog.destroy();
    res.json({ message: 'Blog Deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
