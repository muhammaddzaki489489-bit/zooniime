const { handleRoute } = require('../_utils');

module.exports = (req, res) => handleRoute(req, res, async (scraper) => {
  return scraper.jadwalRilis();
});
