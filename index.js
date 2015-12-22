var Wiki = module.exports = {};
var FS = require('fs');

Wiki.pages = {};

FS.readdirSync(__dirname).filter(function(file) {
  return file.indexOf('.md') === file.length - 3;
}).map(function(file) {
  return {
    name: file.substring(0, file.length - 3),
    contents: FS.readFileSync(__dirname + '/' + file, 'utf8'),
  }
}).forEach(function(page) {
  Wiki.pages[page.name] = page.contents;
})

