import Blog from "../models/Blog.js"; 

export const getAllBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find({});
    res.status(200).json({
      status: "success",
      data: blogs,
    });
  } catch (error) {
    res.status(500).json({
      status: "fail",
      message: "Server error",
    });
  }
};

export const getBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) {
      return res.status(404).json({
        status: "fail",
        message: "Blog not found",
      });
    }
    res.status(200).json({
      status: "success",
      data: blog,
    });
  } catch (error) {
    res.status(500).json({
      status: "fail",
      message: "Server error",
    });
  }
};

export const createBlog = async (req, res) => {
  try {
    const newBlog = await Blog.create(req.body);
    res.status(200).json({ 
      status: "success",
      data: newBlog,
    });
  } catch (error) {
    res.status(400).json({ 
      status: "fail",
      message: error.message,
    });
  }
};


export const updateBlog = async (req, res) => {
  try {
    const blog = await Blog.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!blog) {
      return res.status(404).json({
        status: "fail",
        message: "Blog not found",
      });
    }
    res.status(200).json({
      status: "success",
      data: blog,
    });
  } catch (error) {
    res.status(400).json({
      status: "fail",
      message: error.message,
    });
  }
};


export const deleteBlog = async (req, res) => {
  try {
    const blog = await Blog.findByIdAndDelete(req.params.id);
    if (!blog) {
      return res.status(404).json({
        status: "fail",
        message: "Blog not found",
      });
    }
    res.status(200).json({
      status: "success",
      data: {}, 
    });
  } catch (error) {
    res.status(500).json({
      status: "fail",
      message: "Server error",
    });
  }
};