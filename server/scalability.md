This readme file is the tracker of how do I scale by backend.

1. STEP1 : NGINX
Definition : It act as a load balancer and reverse proxy to server

How nginx work:
          Client
             │
             ▼
           Nginx
      ┌──────┼──────┐
      ▼      ▼      ▼
 Backend1 Backend2 Backend3 

 Firstly setup the reverse proxy to server :
 
 Browser
    │
    ▼
localhost:8080
    │
    ▼
Nginx
    │
    ▼
Express (5000)
    │
    ▼
PostgreSQL + Redis 

## testing 


2. Redis Adapter for WebSocket
