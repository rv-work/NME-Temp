import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'




export const Signup = async (req, res) => {
  try {
    const {
     email , password
    } = req.body;

    const existingUser = await UserModel.findOne({ email });
    
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

 

    const file = req.file;

    const newUser = new UserModel({
     
      email,
      password: hashedPassword,
     
    });

    await newUser.save();

    const token = jwt.sign({ id: newUser._id }, 'secretkey', { expiresIn: '7d' });

    res.cookie('token', token, {
      httpOnly: true,
      secure: true,
      sameSite: 'None', 
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.status(201).json({
      success: true,
      message: 'Signup successful',
      token,
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email
      }
    });

  } catch (error) {
    console.error('Signup Error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Server error during signup',
      error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
    });
  }
};




export const Login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await UserModel.findOne({ email });

    if (!user) return res.status(200).json({ msg: 'User not found' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ msg: 'Invalid credentials' });

    const token = jwt.sign({ id: user._id }, 'secretkey', { expiresIn: '7d' });

    res.cookie('token', token, {
      httpOnly: true,
      secure: true, 
      sameSite: 'None', 
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.status(200).json({ success : true, msg: 'Login successful', user , token  });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};



export const CheckAuth = async (req, res) => {
  try {
    let token = null;

    if (req.cookies?.token) {
      token = req.cookies.token;
    } else if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer ")
    ) {
      token = req.headers.authorization.split(" ")[1];
    }

    if (!token) {
      return res.status(401).json({ msg: "No token. Auth denied" });
    }

    const decoded = jwt.verify(token, "secretkey");

    const user = await UserModel.findById(decoded.id).select("name email");

    if (!user) {
      return res.status(404).json({ msg: "User not found" });
    }

    res.json({ success: true, user });
  } catch (err) {
    console.error(err);
    res.status(401).json({ msg: "Token is not valid" });
  }
};





export const Logout = async (req, res) => {
  try {
     const token = req.cookies.token;
     if (!token) return res.status(401).json({ msg: 'No token. Auth denied' });
     res.clearCookie('token', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production', 
      sameSite: 'Lax', 
     })
     res.json({success : true})

   } catch (err) {
     res.status(401).json({ msg: 'Token is not valid' });
   }
};




