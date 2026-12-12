
const express = require("express")
const router = express.Router();
const {User, Booking, Staff} = require("../modules/module")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const cookieParser = require("cookie-parser")
const auth = require("../middlewares/verify")

router.post("/add", async (req, res) =>{
    try{
    const {name, email, password} = req.body;

        if(!name || !email || !password) return res.status(400).json({message: `all fields are required`})

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if (!emailRegex.test(email)) {
    return res.status(400).json({
        message: "Invalid email address"
    });
}


    const existingUser = await User.findOne({email: email}) 
    if(existingUser) return res.status(409).json({message: `email is already used`})
    const newPassword = await bcrypt.hash(password, 10)
   const newUser = new User({
    name: name,
    email: email,
    password: newPassword
   })

   await newUser.save()

   res.json({message: `registered succesfully`})
   }
   catch(err){
    res.status(401).json({message: `error`})
   }
})
router.post("/find", async (req, res) =>{
    try{
    const {email, password} = req.body;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
        return res.status(400).json({
            message: "Invalid email address"
        });
    }

    const selectedUser = await User.findOne({email: email})
    if(!selectedUser){
         return res.status(401).json({message: `no user is found`})
    }
    const check = await bcrypt.compare(password, selectedUser.password)

   if(check){
    const accessToken = jwt.sign({id: selectedUser._id,
                            name: selectedUser.name,
                            email: selectedUser.email,
                            role: selectedUser.role
    }, process.env.ACCESS_TOKEN, {expiresIn: '15m'});
    const refreshToken = jwt.sign({id: selectedUser._id,
                            name: selectedUser.name,
                            email: selectedUser.email,
                            role: selectedUser.role
    }, process.env.REFRESH_TOKEN, {expiresIn: '7d'});

    res.cookie('refreshToken', refreshToken, {
        httpOnly: true,
        secure: false,
        sameSite: 'lax',
        path: "/user/reLogin",
        maxAge: 7 * 24 * 60 * 60 * 1000,
    })

   return res.json({accessToken: accessToken,role: selectedUser.role, message: `Welcome back! ${selectedUser.name}`})
   }

    return res.status(401).json({message: `password is incorrect`})
   }
   catch(err){
    return res.status(401).json({message: err.message})
   }
})
router.post("/all", async (req, res) =>{
    try{
    const allUser = await User.find()
    

    return res.status(200).json(allUser)
   }
   catch(err){
    return res.status(401).json({message: err.message})
   }
})

router.post("/profile", auth, async(req,res) =>{
    try{
        return res.json({message: `Welcome back`, name: `${req.user.name}`})

    }
    catch(err){
        console.log(err)
        return res.status(500).json({message: `err`})
    }
} )

router.post("/staffProfile", auth, async(req,res) =>{
    try{
        const loginStaff = await Staff.find({name: req.user.name})

    return res.json({message: `Welcome back`, profile: loginStaff})


    }
    catch(err){
        console.log(err)
        return res.status(500).json({message: `err`})
    }
} )

router.post("/staffAppointments", auth, async(req,res) =>{
    try{

    const { date } = req.query;

    if (!/^\d{4}-\d{2}-\d{2}$/.test(date || "")) {
      return res.status(400).json({ message: "date must be YYYY-MM-DD" });
    }

    const start = new Date(`${date}T00:00:00.000Z`);
    const end = new Date(`${date}T23:59:59.999Z`);

    const bookings = await Booking.find({
      staff: req.user.name,
      date: { $gte: start, $lte: end },
    }).lean();

    return res.json({message: `Welcome back`, appointment: bookings})


    }
    catch(err){
        console.log(err)
        return res.status(500).json({message: `err`})
    }
} )


router.post("/allBookings", auth, async (req, res) =>{
    try{
    if(req.user.role !== "admin"){
        return res.status(403).json({message: `no permission allowed`})
    }
    const allBookings = await Booking.find().sort({createdAt: -1})
    

    return res.status(200).json(allBookings)
   }
   catch(err){
    return res.status(401).json({message: err.message})
   }
})

router.post("/booking", auth, async(req,res) =>{
    try{
        const user = req.user.name;

        const allBookings = await Booking.find({customer: user})

        return res.json({message: `Welcome back`, booking: allBookings})

    }
    catch(err){
        console.log(err)
        return res.status(500).json({message: `err`})
    }
} )

router.post("/allBookings/date", async (req, res) =>{
    try{

    const {date} = req.body;
    const allBookings = await Booking.find({date: date})
    

    return res.status(200).json({data: allBookings})
   }
   catch(err){
    return res.status(401).json({message: err.message})
   }
})


router.post("/reLogin", async (req, res) =>{

    const refreshToken = req.cookies.refreshToken;
    if(!refreshToken) return res.status(401).json({error: `no refresh token`})

    try{
        const decoded = jwt.verify(refreshToken, process.env.REFRESH_TOKEN);
        const accessToken = jwt.sign({id: decoded._id,
                            name: decoded.name,
                            email: decoded.email}, process.env.ACCESS_TOKEN, {expiresIn: '15m'});


            return res.json({accessToken: accessToken,})
   }
   catch(err){
    return res.status(401).json({message: err.message})
   }
})

router.post("/logout", (req,res) =>{
    res.clearCookie('refreshToken', {

        httpOnly: true,
        secure: false,
        sameSite: 'lax',
        path: "/user/reLogin",
        });

    res.json({message: `logged out`})
})

module.exports = router;

module.exports = router