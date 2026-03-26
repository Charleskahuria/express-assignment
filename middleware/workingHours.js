function workingHoursMiddleware(req, res, next) {
  const now = new Date();
  const day = now.getDay();
  const hour = now.getHours();
  const isWeekday = day >= 1 && day <= 5;
  const isWorkingHour = hour >= 9 && hour < 17;

  if (isWeekday && isWorkingHour) {
    return next();
  }

  return res.status(403).sendFile(
    require("path").join(__dirname, "..", "views", "closed.html")
  );
}

module.exports = workingHoursMiddleware;
