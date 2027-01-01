const D = require(process.env.MORO_SKILL + '/library/director.js');
module.exports = D.film(__dirname, D.parts(__dirname));
