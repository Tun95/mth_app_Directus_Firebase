const log  = require('debug')('server.js');

const server = require('./src/server');
const config = require('./config/index');

server.listen(config.port, () => {
  log(`Server started on port ${config.port}`);
});