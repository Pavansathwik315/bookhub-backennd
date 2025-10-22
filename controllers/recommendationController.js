export const getRecommendations = (req, res) => {
  res.json([{ bookId: 1, title: "Sample Book", score: 9.5 }]);
};
