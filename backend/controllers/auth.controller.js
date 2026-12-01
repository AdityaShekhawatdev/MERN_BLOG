const authModel = require("../models/auth");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken")

const signupUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({
        message: "All fields required",
      });
    }

    const existingUser = await authModel.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        message: "user already exists",
      });
    }

    const hashPassword = await bcrypt.hash(password, 10);

    const newUser = await authModel.create({
      name,
      email,
      password: hashPassword,
    });
    if (!newUser) {
      return res.status(400).json({
        message: "Error on account creation",
      });
    }
    res.status(201).json({
      message: "account created successfully",
      user:{
        id: newUser._id,
        name: newUser.name,
        email: newUser.email
      }
    });
  } catch (error) {
    console.log("error in signup user", error);
    res.status(500).json({
      message: "Internal server error",
    });
  }
};

const loginUser = async (req,res)=>{
    try {
        const {email,password} = req.body

    if(!email || !password){
        return res.status(400).json({
            message:"Please fill all fields"
        })
    }

    const userExists = await authModel.findOne({email})
    if (!userExists){
        return res.status(400).json({
            message:"User not found"
        })
    }
    
    const isMatch = await bcrypt.compare(password,userExists.password)
    if(!isMatch){
        return res.status(400).json({
            message:"User not found"
        })
    }

    const token = jwt.sign({id:userExists._id,email:userExists.email},process.env.JWT_SECRET ,{expiresIn: '7d'})

    res.status(200).json({
        message:"Login successfully",
        token,
        user:{
            id:userExists._id,
            name: userExists.name,
            email: userExists.email
        }
    })
    } catch (error) {
        console.log("error in login user", error);
    res.status(500).json({
      message: "Internal server error",
    });
    }
}

module.exports = { signupUser, loginUser };
