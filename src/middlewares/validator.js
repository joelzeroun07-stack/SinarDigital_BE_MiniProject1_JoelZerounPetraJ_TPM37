const validateFood = (req, res, next) => {
  const { name, rating } = req.body;

  if (!name || !rating) {
    return res.status(400).json({ error: "Name dan rating wajib diisi" });
  }

  next();
};

export default validateFood;
