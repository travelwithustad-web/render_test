// This film is written in parts: parts/01.js, parts/02.js ... Next step: bash studio next NAME
const D = require(process.env.MORO_SKILL + '/library/director.js');
module.exports = D.film(__dirname, D.parts(__dirname));
