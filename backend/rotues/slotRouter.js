const express = require("express")
const router = express.Router()
const {Booking, Service} = require("../modules/module")

const Stripe = require("stripe") 
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

router.post("/create-checkout-session", async (req, res) => {
  try{
    const { id } = req.body
    const selectedService = await Service.findById(id);
    const name = selectedService.name;
    const price = selectedService.price;

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    line_items: [{
      price_data: {
        currency: "usd",
        product_data: { name: name },
        unit_amount: price * 100, // $20.00
      },
      quantity: 1,
    }],
   success_url: `${process.env.VITE_API_URL}/Form?session_id={CHECKOUT_SESSION_ID}`,
cancel_url: `${process.env.VITE_API_URL}/Form?canceled=true`,
  });
  res.json({url: session.url});
}
catch(err){
  res.status(500).json({error: err.message})
}
});

router.get("/session-status", async (req, res) => {
  try {
    const session = await stripe.checkout.sessions.retrieve(req.query.session_id);
    res.json({ status: session.payment_status });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});


router.post("/add", async (req, res) => {
    try{
  const newSlot = new Booking(req.body)
  await newSlot.save();


  res.json({ message: "booking is done successfully"});
    }

  catch(error){
    console.log(error)
        res.status(400).json({message: "can't add this slot"})
    }
});


module.exports = router