const helpers = {
  createFood: (data) => ({
    id: Date.now(),
    name: data.name,
    rating: Number(data.rating)
  }),
};

export default helpers;
