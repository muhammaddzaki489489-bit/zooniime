const { handleRoute } = require('../_utils');

module.exports = (req, res) => handleRoute(req, res, async (scraper, req) => {
  const page = parseInt(req.query.page) || 1;
  return scraper.complete(page);
});
