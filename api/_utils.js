const { NontonAnimeXScraper } = require('./_scraper');

// Vercel serverless: tiap invocation bisa instance baru,
// tapi reuse antar warm invocation kalau memungkinkan (lebih cepat).
let _scraper;
function getScraper(){
  if(!_scraper) _scraper = new NontonAnimeXScraper();
  return _scraper;
}

function setCors(res){
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
}

async function handleRoute(req, res, fn){
  setCors(res);
  if(req.method === 'OPTIONS'){
    res.status(204).end();
    return;
  }
  try{
    const result = await fn(getScraper(), req);
    res.status(200).json(result);
  }catch(err){
    console.error(err);
    res.status(500).json({
      creator: 'rynaqrtz',
      error: true,
      message: err.message || 'Terjadi kesalahan pada server.'
    });
  }
}

module.exports = { getScraper, handleRoute };
