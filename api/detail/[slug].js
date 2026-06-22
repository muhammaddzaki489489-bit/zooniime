const { handleRoute } = require('../_utils');

module.exports = (req, res) => handleRoute(req, res, async (scraper, req) => {
  const { slug } = req.query;
  return scraper.detail(slug);
});
