import IORedis from 'ioredis'

const connection = new IORedis({
    host: '127.0.0.1',
    port:6379,
    maxRetriesRequest: null,
});

export default connection