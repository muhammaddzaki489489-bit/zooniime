const { handleRoute } = require('../../_utils');

module.exports = (req, res) => handleRoute(req, res, async (scraper, req) => {
  const { slug, page } = req.query;
  const pageNum = parseInt(page) || 1;
  return scraper.genre(slug, pageNum);
});
