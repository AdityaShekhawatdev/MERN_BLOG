const Blog = require("../models/blog");

// Create Blog
const createBlog = async (req, res) => {
  try {
    const { title, description } = req.body;
    const image = req.file ? `/uploads/${req.file.filename}` : req.body.image || "";

    if (!title || !description) {
      return res.status(400).json({ message: "Please fill all fields" });
    }

    const newBlog = await Blog.create({
      title,
      description,
      image: image || "",
      author: req.user.id,
    });

    res.status(201).json({
      message: "Blog created successfully",
      blog: newBlog,
    });
  } catch (error) {
    console.log("Error in createBlog:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};


// Get Blog

const getAllBlog = async (req,res)=>{
    try {
        const blogs = await Blog.find().populate('author','name email').sort({createdAt: -1})

       return res.status(200).json({
            success:true,
            count: blogs.length,
            blogs
        })
    } catch (error) {
        console.log("Error in getAllBlogs:", error);
        res.status(500).json({ message: "Internal server error" });
    }
}

// Get Blog By Id
const getBlogById = async (req,res)=>{
    try {
      const blogId = req.params.id
      const blog = await Blog.findById(blogId).populate('author', 'name email')

      if(!blog){
        return res.status(404).json({message: "Blog not found"})
      }
      
      res.status(200).json({success: true, blog})
    } catch (error) {
      console.log("Error in getBlogById:", error);
      res.status(500).json({ message: "Internal server error" });
    }
}

const updateBlog = async (req,res)=>{
  try {
    const blogId = req.params.id;
    const blog = await Blog.findById(blogId)

    if(!blog){
      req.status(404).json({message: "Blog not found"})
    }

    if (blog.author.toString() !== req.user.id) {
      return res.status(403).json({message:"Unauthorized: You can only change your blogs"})
    }

    const updatedBlog = await Blog.findByIdAndUpdate(
      blogId,
      {$set: req.body},
      {new:true}
    )

    res.status(200).json({
      message:"Blog updated successfully",
      blog: updatedBlog
    })

  } catch (error) {
    console.log("Error in updateBlog:", error);
    res.status(500).json({ message: "Internal server error" });
  }
}

const deleteBlog = async (req,res)=>{
  try {
      const blogId = req.params.id;
      const blog = await Blog.findById(blogId)

      if(!blog){
      req.status(404).json({message: "Blog not found"})
    }

    if (blog.author.toString() !== req.user.id) {
      return res.status(403).json({message:"Unauthorized: You can only delete your blogs"})
    }

    const deleteBlog = await Blog.findByIdAndDelete(blogId)

    res.status(200).json({
      message:"Blog deleted successfully",
      blog: deleteBlog
    })

  } catch (error) {
    console.log("Error in DeleteBlog:", error);
    res.status(500).json({ message: "Internal server error" });
  }
}


// Like Function

const toggleLike = async (req,res)=>{
  try {
      const blogId = req.params.id;
      const userId = req.user.id;

    const blog = await Blog.findById(blogId)
    if(!blog){
      return res.status(404).json({message:"Blog not found"})
    }

    const alreadyLiked = blog.likes.some((id)=> id.equals(userId))

    const updatedBlog = await Blog.findByIdAndUpdate(
      blogId,
      alreadyLiked ? {$pull : {likes:userId}} :
       {$addToSet: {likes:userId}, $pull: {dislike: userId}},
      {new:true}

    )

    return res.status(200).json({
            success: true,
            likesCount: updatedBlog.likes.length,
            dislikesCount: updatedBlog.dislike.length,
            blog: updatedBlog
        });

  } catch (error) {
    console.error("Error in toggleLike:", error);
        return res.status(500).json({ message: "Internal server error" });
  }
}

const toggleDislike = async (req, res) => {
    try {
        const blogId = req.params.id;
        const userId = req.user.id;

        const blog = await Blog.findById(blogId);
        if (!blog) {
            return res.status(404).json({ message: "Blog not found" });
        }

        const alreadyDisliked = blog.dislike.some((id) => id.equals(userId));

        const updatedBlog = await Blog.findByIdAndUpdate(
            blogId,
            alreadyDisliked
                ? { $pull: { dislike: userId } }
                : { $addToSet: { dislike: userId }, $pull: { likes: userId } },
            { new: true }
        );

        return res.status(200).json({
            success: true,
            likesCount: updatedBlog.likes.length,
            dislikesCount: updatedBlog.dislike.length,
            blog: updatedBlog
        });
    } catch (error) {
        console.error("Error in toggleDislike:", error.message);
        return res.status(500).json({ message: "Internal server error" });
    }
};

module.exports = {createBlog,getAllBlog,getBlogById,updateBlog,deleteBlog,toggleLike,toggleDislike}