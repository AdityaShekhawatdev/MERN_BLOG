const express = require("express")
const {createBlog,getAllBlog,getBlogById,deleteBlog,updateBlog,toggleDislike,toggleLike} = require("../controllers/blog.controller") 
const verifyToken = require("../middleware/authMiddleware")
const upload = require("../middleware/uploadMiddleware")


const router = express.Router()

router.post("/blogs/create",verifyToken,upload.single("image"),createBlog)
router.get("/bogs",getAllBlog)
router.get("/blogs/:id",verifyToken,getBlogById)
router.put("/blogs/update/:id",verifyToken,updateBlog)
router.delete("/blogs/delete/:id",verifyToken,deleteBlog)
router.put("/blogs/like/:id",verifyToken,toggleLike)
router.put("/blogs/dislike/:id",verifyToken,toggleDislike)

module.exports = router