import BlogModel from "../models/Blog.js"; 

export const getAllBlogs = async () => { 
    return await BlogModel.find();
};

export const createBlog = async (blog) => { 
    return await BlogModel.create(blog);
};

export const getBlogById = async (id) => { 
    return await BlogModel.findById(id);
};

export const updateBlog = async (id, blog) => { 
    return await BlogModel.findByIdAndUpdate(id, blog);
};

export const deleteBlog = async (id) => { 
    return await BlogModel.findByIdAndDelete(id);
};