const express = require("express")
const {signupUser,loginUser} = require("../controllers/auth.controller")

const router = express.Router()



router.post("/auth/signup",signupUser)
router.post("/auth/login",loginUser)

module.exports = router
