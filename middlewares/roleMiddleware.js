module.exports = (...allowedRoles) => {
  return (req, res, next) => {
    // req.user logic is populated by authMiddleware before this runs
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ 
        message: "Forbidden: You do not have permission to access this resource" 
      });
    }
    next();
  };
};
