const authorizeRoles = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        message: `Access Denied: Role '${req.user?.role || 'Guest'}' is not authorized to execute this workspace operation.`
      });
    }

    next();
  };
};

module.exports = { authorizeRoles };