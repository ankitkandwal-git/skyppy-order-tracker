import pinoHttp from 'pino-http'

import logger from '../config/logger.js'

const loggerMiddleware  = pinoHttp({
    logger,
    serializers: {
  req: (req) => ({ method: req.method, url: req.url }),
  res: (res) => ({ statusCode: res.statusCode }),
}
})

export default loggerMiddleware;