import ApiError from "../utils/ApiError.js";

export const ownerOnly = (req, res, next) => {
  if (req.user.role !== "OWNER") {
    return next(new ApiError(403, "Only shop owners allowed"));
  }

  next();
};
