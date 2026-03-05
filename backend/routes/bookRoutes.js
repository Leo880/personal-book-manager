const router = require("express").Router();
const Book = require("../models/Book");
const auth = require("../middleware/authMiddleware");

router.post("/",auth, async (req,res)=>{

  const book = await Book.create({
    ...req.body,
    userId:req.userId
  });

  res.json(book);
});

router.get("/",auth, async (req,res)=>{

  const books = await Book.find({userId:req.userId});

  res.json(books);
});

router.put("/:id",auth, async (req,res)=>{

  const book = await Book.findByIdAndUpdate(
    req.params.id,
    req.body,
    {new:true}
  );

  res.json(book);
});

router.delete("/:id",auth, async (req,res)=>{

  await Book.findByIdAndDelete(req.params.id);

  res.json({message:"Book deleted"});
});

module.exports = router;