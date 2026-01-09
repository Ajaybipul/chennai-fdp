const User= require('../models/User');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');




// Helper to set cookie
const setTokenCookie = (res, token) => {
  res.cookie('token', token, {
    httpOnly: true,                                 // JS cannot read it
    secure: process.env.NODE_ENV === 'production',  // only https in prod
    sameSite: 'strict',                             // CSRF protection
    maxAge: 7 * 24 * 60 * 60 * 1000                 // 7 days
  });
};

// REGISTER
exports.registerController = async (req, res) => {
  const { username, password, email, role } = req.body;

  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) {          
      return res.status(400).json({ message: 'User already exists' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = new User({
      username,
      password: hashedPassword,
      email,
      role
    });

    await newUser.save();

    const token = jwt.sign({ id: newUser._id }, process.env.JWT_SECRET, {
      expiresIn: '1h',
    });

    setTokenCookie(res, token);

    res.status(201).json({
      message: 'User registered successfully',
      user: {
        id: newUser._id,
        username: newUser.username,
        email: newUser.email,
        role: newUser.role,
      }
    });
  } catch (error) {
    console.error('Error registering user:', error);
    return res.status(500).json({ message: 'Server error' });
  }
};

// LOGIN
exports.loginController = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({ message: 'Invalid email or password' });
    }

    const isMatched = await bcrypt.compare(password, user.password);
    if (!isMatched) {
      return res.status(404).json({ message: 'Invalid email or password' });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: '1h',
    });

    setTokenCookie(res, token);

    res.status(200).json({
      message: 'Login successful',
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role,
      }
    });
  } catch (error) {
    console.error('Error logging in:', error);
    return res.status(500).json({ message: 'Internal Server error' });
  }
};


// update user


exports.updateUserController=async(req,res)=>{
    const {username,email , password ,role}=req.body
    

    try {

        const userId = req.user?.id;
        const user=await User.findById(userId)

        if(!user){
            return res.status(404).json({message:'User not found'})
        
        }

        // update provide field only 

        if(username) user.username=username
        if(email)  user.email=email
        if(password) {
            const salt=await bcrypt.genSalt(10)
          user.password=await bcrypt.hash(password,salt)
            
        }
        if(role) user.role=role
        
        const updatedUser=await user.save()

        return res.status(200).json({message:'User updated successfully',


            user:{

                id:updatedUser._id,
                username:updatedUser.username,
                email:updatedUser.email,
                role:updatedUser.role
            }
        })

        
    } catch (error) {
        res.status(500).json({message:'Error updating user'})
    }
}


exports.deleteUserController=async(req,res)=>{

    try {
          const userId = req.user?.id;
          const user=await User.findByIdAndDelete(userId)
          if(!user){
            return res.status(404).json({message:'User not found'})
        
          }
          return res.status(200).json({message:'User deleted successfully'})
        

    } catch (error) {
        
        console.log(error)
        return res.status(500).json({message:'Error deleting user'})
    }
}
        
    
