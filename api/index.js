module.exports = (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.status(200).json({
    name: 'NontonAnimeX Scraper API (Vercel Serverless)',
    creator: 'rynaqrtz',
    endpoints: [
      'GET /api/home/:page?',
      'GET /api/terbaru/:page?',
      'GET /api/jadwal-rilis',
      'GET /api/ongoing/:page?',
      'GET /api/complete/:page?',
      'GET /api/genre/:slug/:page?',
      'GET /api/search/:query/:page?',
      'GET /api/detail/:slug',
      'GET /api/episode/:slug'
    ]
  });
};
