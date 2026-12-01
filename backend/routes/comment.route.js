const express = require("express")
const router = express.Router();
const verifyToken = require("../middleware/authMiddleware")
const {
    addComment,
    getCommentsByBlog,
    deleteComment
} = require("../controllers/comment.controller");

router.post("/comments/:blogId", verifyToken, addComment);
router.get("/comments/:blogId", getCommentsByBlog);
router.delete("/comments/:commentId", verifyToken, deleteComment);

module.exports = router;