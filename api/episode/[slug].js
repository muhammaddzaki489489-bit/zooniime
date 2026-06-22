const { handleRoute } = require('../_utils');

module.exports = (req, res) => handleRoute(req, res, async (scraper, req) => {
  const { slug, follow } = req.query;
  const shouldFollow = follow !== 'false'; // default true
  const result = await scraper.episode(slug, shouldFollow);

  // _getEpisodeList() di dalam scraper kadang gagal diam-diam (network/timeout)
  // dan balik array kosong. detail() lebih reliable untuk mengambil daftar
  // episode, jadi dipakai sebagai fallback memakai slug seri yang sama.
  if (result && (!result.episodeList || result.episodeList.length === 0) && result.slug) {
    try {
      const detailResult = await scraper.detail(result.slug);
      const episodesFromDetail = (detailResult && detailResult.data && detailResult.data.episodes) || [];
      if (episodesFromDetail.length) {
        result.episodeList = episodesFromDetail.map(ep => ({
          episode: ep.episode,
          title: ep.title,
          url: ep.url
        }));
        // detail() juga membawa poster yang lebih reliable
        if (detailResult.data.poster && result.data && !result.data.poster) {
          result.data.poster = detailResult.data.poster;
        }
      }
    } catch (e) {
      // biarkan episodeList tetap kosong kalau fallback juga gagal
      console.error('Fallback detail() untuk episodeList gagal:', e.message);
    }
  }

  return result;
});
