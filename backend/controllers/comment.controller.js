const Comment = require("../models/comment")
const Blog = require("../models/blog")

const addComment = async (req,res)=>{
    try {
        const {blogId} = req.params;
        const {text} = req.body;
        const userId = req.user.id; 
        
        if(!text || !text.trim()){
            return res.status(400).json({ message: "Comment text cannot be empty" });
        }

        const blog = await Blog.findById(blogId)
        if(!blog){
            return res.status(404).json({ message: "Blog not found" });
        }

        const comment = await Comment.create({
            text:text.trim(),
            blogId:blogId,
            user:userId
        })

        await comment.populate("user", "name email")

        return res.status(201).json({
            success: true,
            message: "Comment added successfully",
            comment
        });
    } catch (error) {
        console.error("Error in addComment:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

// Get all comments for a blog
const getCommentsByBlog = async (req, res) => {
    try {
        const { blogId } = req.params;

        const comments = await Comment.find({blogId})
            .populate("user", "name email")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: comments.length,
            comments
        });
    } catch (error) {
        console.error("Error in getCommentsByBlog:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
};

// Delete a comment (only by comment author)
const deleteComment = async (req, res) => {
    try {
        const { commentId } = req.params;
        const userId = req.user.id;

        const comment = await Comment.findById(commentId);
        if (!comment) {
            return res.status(404).json({ message: "Comment not found" });
        }

        if (!comment.user.equals(userId)) {
            return res.status(403).json({
                message: "Unauthorized: You can only delete your own comments"
            });
        }

        await Comment.findByIdAndDelete(commentId);

        return res.status(200).json({
            success: true,
            message: "Comment deleted successfully"
        });
    } catch (error) {
        console.error("Error in deleteComment:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
};

module.exports = { addComment, getCommentsByBlog, deleteComment };

