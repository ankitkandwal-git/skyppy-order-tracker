```````````````` PHASE 2 RoadMap````````````````` 
Validation

Logging-Pino http

Global Error Handling

Helmet

CORS

Rate Limiting

Swagger API done

Health Checks :-

first add health check in controller/health.controller.js
then add routes /health.routes/js
add routes in app.js"- app.use('/api/routes',healthCheck)
Test in postman

how it work:
Monitoring Tool
       │
Every 30 sec
       │
GET /api/v1/health
       │
Backend
       │
Checks:
✓ Database
✓ Server
✓ Memory
       │
Returns:
200 OK

Redis:-