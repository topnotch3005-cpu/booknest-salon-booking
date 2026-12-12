const express = require("express")
const router = express.Router()
const {Service} = require("../modules/module")

const multer = require("multer");
const path = require("path");

const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});
const upload = multer({ storage });


const services = [
  {
    id: 1,
    name: "Haircut & Styling",
    category: "Hair",
    description: "Professional haircut and styling tailored to your personality.",
    price: 499,
    duration: 45,
    image: "/images/haircut.jpg",
    popular: true,
  },
  {
    id: 2,
    name: "Hair Coloring",
    category: "Hair",
    description: "Beautiful hair color with premium products and expert care.",
    price: 1499,
    duration: 90,
    image: "/images/hair-color.jpg",
    popular: true,
  },
  {
    id: 3,
    name: "Hair Treatment",
    category: "Hair",
    description: "Deep conditioning treatment for smooth and healthy hair.",
    price: 999,
    duration: 60,
    image: "/images/hair-treatment.jpg",
    popular: false,
  },
  {
    id: 4,
    name: "Facial Treatment",
    category: "Skin",
    description: "Refresh your skin with a relaxing deep cleansing facial.",
    price: 799,
    duration: 60,
    image: "/images/facial.jpg",
    popular: true,
  },
  {
    id: 5,
    name: "Deep Cleansing Facial",
    category: "Skin",
    description: "A rejuvenating facial designed to cleanse and hydrate your skin.",
    price: 1199,
    duration: 75,
    image: "/images/deep-facial.jpg",
    popular: false,
  },
  {
    id: 6,
    name: "Manicure",
    category: "Nails",
    description: "Complete nail care with shaping, cleaning and polish.",
    price: 399,
    duration: 40,
    image: "/images/manicure.jpg",
    popular: false,
  },
  {
    id: 7,
    name: "Pedicure",
    category: "Nails",
    description: "Relaxing foot care with exfoliation and moisturizing.",
    price: 499,
    duration: 45,
    image: "/images/pedicure.jpg",
    popular: false,
  },
  {
    id: 8,
    name: "Spa & Massage",
    category: "Spa",
    description: "Relax your body and mind with a soothing massage.",
    price: 1299,
    duration: 60,
    image: "/images/spa.jpg",
    popular: true,
  },
  {
    id: 9,
    name: "Head Massage",
    category: "Spa",
    description: "A calming scalp massage to relieve stress and tension.",
    price: 499,
    duration: 30,
    image: "/images/head-massage.jpg",
    popular: false,
  },
  {
    id: 10,
    name: "Bridal Makeup",
    category: "Makeup",
    description: "Professional bridal makeup for your special occasion.",
    price: 4999,
    duration: 150,
    image: "/images/bridal-makeup.jpg",
    popular: true,
  },
];

router.get("/", async(req,res) =>{
    try{
    const serviceList = await Service.find();
    res.status(200).json(serviceList)

    }
    catch{
        res.status(401).json({message: "can't load services"})
    }
})


router.post("/add", upload.single("image"), async (req, res) => {
  const { name, description, price, duration, category, isActive, isPopular } = req.body;
  const imagePath = req.file?.filename;
  
  const newService = new Service({
    name,
    description,
    image: imagePath,
    price: Number(price),
    duration: Number(duration),
    category: category,
    isActive: isActive === "true",
    isPopular: isPopular === "true",
  })
  await newService.save();

  res.json({ message: "ok", imagePath });
});

router.post("/update", async(req, res) =>{
  try{
      const {updatingServiceId, updatingService} = req.body;
      await Service.findByIdAndUpdate(updatingServiceId, updatingService)
      res.status(200).json('updated')
  }
  catch{
        res.status(401).json({message: "can't add new service"})
    }
})

module.exports = router