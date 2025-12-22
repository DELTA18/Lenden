import User from "../models/User.model.js";

export const getUsers = async (req, res) => {
  const users = await User.find(
    { _id: { $ne: req.user._id } },
    "name email"
  );

  res.status(200).json(users);
};
