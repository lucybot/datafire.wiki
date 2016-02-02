var Wiki = require('wiki-serve');
module.exports = new Wiki({directory: __dirname, bootstrap: false});
