const { handleRoute } = require('../../_utils');

module.exports = (req, res) => handleRoute(req, res, async (scraper, req) => {
  const { query, page } = req.query;
  const pageNum = parseInt(page) || 1;
  return scraper.search(query, pageNum);
});
