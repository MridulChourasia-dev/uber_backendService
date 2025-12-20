# Uber Clone Backend - Quick Start Guide

## 🚀 Quick Start (3 Steps)

### Option 1: Using Docker (Recommended)

```bash
# 1. Start all services (MongoDB, Redis, Backend)
docker-compose up -d

# 2. Check if services are running
docker-compose ps

# 3. Access the API
# - API: http://localhost:3000
# - Swagger Docs: http://localhost:3000/api
```

### Option 2: Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start MongoDB and Redis (using Docker)
docker-compose up -d mongodb redis

# 3. Start the development server
npm run start:dev

# Access the API at http://localhost:3000
# Swagger docs at http://localhost:3000/api
```

## 📝 Environment Setup

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

Update the values in `.env` as needed.

## 🧪 Test the API

### 1. Register a User (Rider)

```bash
curl -X POST http://localhost:3000/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "email": "rider@example.com",
    "password": "password123",
    "phone": "+15551234567",
    "fullName": "John Doe",
    "role": "rider"
  }'
```

### 2. Register a Driver

```bash
curl -X POST http://localhost:3000/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "email": "driver@example.com",
    "password": "password123",
    "phone": "+15559876543",
    "fullName": "Jane Smith",
    "role": "driver"
  }'
```

### 3. Login

```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type": "application/json" \
  -d '{
    "email": "rider@example.com",
    "password": "password123"
  }'
```

Save the `token` from the response for authenticated requests.

### 4. Get Profile

```bash
curl -X GET http://localhost:3000/api/users/profile \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## 🔌 WebSocket Connection (React Native)

```javascript
import io from 'socket.io-client';

const socket = io('http://localhost:3000', {
  auth: {
    token: 'YOUR_JWT_TOKEN'
  }
});

// Register user
socket.emit('register', { userId: 'user-id' });

// Join a ride
socket.emit('join:ride', { rideId: 'ride-id' });

// Listen for updates
socket.on('ride:update', (data) => {
  console.log('Ride updated:', data);
});
```

## 📊 Database Access

### MongoDB Shell

```bash
docker exec -it uber-clone-mongodb mongosh -u admin -p password

# Inside MongoDB shell:
use uber_clone
db.users.find()
db.rides.find()
```

### Redis CLI

```bash
docker exec -it uber-clone-redis redis-cli

# Inside Redis CLI:
KEYS *
GET key_name
```

## 🐛 Troubleshooting

### Port already in use

```bash
# Find process using port 3000
netstat -ano | findstr :3000

# Kill the process
taskkill /PID <PID> /F
```

### Docker issues

```bash
# Remove all containers and volumes
docker-compose down -v

# Rebuild and start
docker-compose up -d --build
```

### MongoDB connection issues

Make sure MongoDB is running:

```bash
docker-compose ps mongodb
```

Check MongoDB logs:

```bash
docker-compose logs mongodb
```

## 📚 Next Steps

1. ✅ Explore the Swagger documentation at http://localhost:3000/api
2. ✅ Test the API endpoints using Postman or curl
3. ✅ Connect your React Native app to the backend
4. ✅ Implement WebSocket connections for real-time features
5. ✅ Customize the business logic as needed

## 🎯 Key Features to Test

- [ ] User registration and login
- [ ] Driver registration with vehicle details
- [ ] Request a ride
- [ ] Accept a ride (as driver)
- [ ] Real-time location updates
- [ ] Complete a ride
- [ ] Rate a ride
- [ ] View ride history
- [ ] Manage payment methods
- [ ] View driver earnings

## 📞 Need Help?

- Check the main [README.md](README.md) for detailed documentation
- Review the Swagger docs at http://localhost:3000/api
- Check the logs: `docker-compose logs -f`

Happy coding! 🚀
