const express = require("express")
const router = express.Router()
const {Staff} = require("../modules/module")

const multer = require("multer");
const path = require("path");

const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});
const upload = multer({ storage });


router.get("/", async(req,res) =>{
    try{
    const StaffList = await Staff.find();
    res.status(200).json(StaffList)

    }
    catch{
        res.status(500).json({message: "can't load Staffs"})
    }
})

router.post("/add",upload.single("profile"), async(req, res) =>{
  try{
       const { name, email, phone, role, speciality, services, isAvailable } = req.body;
        const imagePath = req.file?.filename;
        
        const newStaff = new Staff({
          name,
          email,
          phone,
          profile: imagePath,
          role,
          speciality,
          services: JSON.parse(services),
          isAvailable: isAvailable === "true",
        })

        await newStaff.save()
      res.status(200).json('saved')
  }
  catch(err){
        console.log(err)
        res.status(401).json({message: "can't add new Staff"})
    }
})

router.post("/update", async(req, res) =>{
  try{
      const {updatingStaffId, updatingStuffForm} = req.body;
      await Staff.findByIdAndUpdate(updatingStaffId, updatingStuffForm)
      res.status(200).json('updated')
  }
  catch(err){
    console.log(err)
        res.status(401).json({message: "can't add new Staff"})
    }
})

router.post("/delete", async(req, res) =>{
  try{
      const {id} = req.body;
      await Staff.findByIdAndDelete(id)

      const StaffList = await Staff.find();
      res.status(200).json({list: StaffList})
  }
  catch(err){
    console.log(err)
        res.status(401).json({message: "can't add new Staff"})
    }
})

module.exports = router