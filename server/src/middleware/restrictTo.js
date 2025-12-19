import AppError from "../utils/appError.js";

// ...roles means we can pass multiple allowed roles like restrictTo('admin', 'moderator')
export const restrictTo = (...roles) => {
  return (req, res, next) => {
    // req.user is set by the verifyToken middleware beforehand
    if (!roles.includes(req.user.role)) {
      return next(new AppError('You do not have permission to perform this action', 403));
    }
    next();
  };
};