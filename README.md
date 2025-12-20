# Uber Clone Backend

A comprehensive Uber clone backend built with NestJS, MongoDB, WebSockets, and Docker. This backend provides all the necessary APIs for a ride-sharing application with real-time features.

## 🚀 Features

- **Authentication & Authorization**: JWT-based authentication with role-based access control (Rider/Driver)
- **User Management**: Complete user profile management with saved places
- **Driver Management**: Driver registration, verification, vehicle management, and online/offline status
- **Ride Management**: Real-time ride requests, matching, tracking, and completion
- **Payment Methods**: Multiple payment method support (Card, Wallet, Cash)
- **Earnings Tracking**: Comprehensive driver earnings with daily/weekly/monthly breakdowns
- **Real-time Updates**: WebSocket integration for live ride updates and driver location tracking
- **Geospatial Queries**: MongoDB geospatial indexing for nearby driver searches
- **API Documentation**: Complete Swagger/OpenAPI documentation

## 📋 Prerequisites

- Node.js 20+ 
- Docker & Docker Compose
- MongoDB 7.0+
- Redis 7+ (for caching and real-time features)

## 🛠️ Installation

### 1. Clone the repository

```bash
git clone <repository-url>
cd uber-clone-backend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Environment Configuration

Create a `.env` file in the root directory:

```env
# Application
NODE_ENV=development
PORT=3000

# MongoDB
MONGO_USERNAME=admin
MONGO_PASSWORD=password
MONGO_DATABASE=uber_clone
MONGODB_URI=mongodb://admin:password@localhost:27017/uber_clone?authSource=admin

# JWT
JWT_SECRET=your-super-secret-jwt-key-change-in-production
JWT_EXPIRES_IN=7d

# Redis
REDIS_HOST=localhost
REDIS_PORT=6379
```

## 🐳 Docker Setup

### Start all services (MongoDB, Redis, Backend)

```bash
docker-compose up -d
```

### Stop all services

```bash
docker-compose down
```

### View logs

```bash
docker-compose logs -f backend
```

## 💻 Development

### Run in development mode

```bash
npm run start:dev
```

### Build the project

```bash
npm run build
```

### Run in production mode

```bash
npm run start:prod
```

### Run tests

```bash
npm test
```

## 📚 API Documentation

Once the application is running, access the Swagger documentation at:

```
http://localhost:3000/api
```

## 🔑 API Endpoints Overview

### Authentication
- `POST /auth/signup` - Register new user
- `POST /auth/login` - Login user
- `GET /auth/profile` - Get current user profile

### Users
- `GET /api/users/profile` - Get user profile
- `PATCH /api/users/profile` - Update user profile
- `GET /api/users/saved-places` - Get saved places
- `POST /api/users/saved-places` - Add saved place
- `DELETE /api/users/saved-places/:id` - Delete saved place

### Payment Methods
- `GET /api/users/payment-methods` - Get all payment methods
- `POST /api/users/payment-methods` - Add payment method
- `PATCH /api/users/payment-methods/:id/set-default` - Set default payment method
- `DELETE /api/users/payment-methods/:id` - Delete payment method

### Drivers
- `POST /api/drivers/register` - Register as driver
- `PATCH /api/drivers/status` - Toggle online/offline status
- `GET /api/drivers/nearby-rides` - Get nearby ride requests
- `POST /api/drivers/rides/:rideId/accept` - Accept ride request
- `PATCH /api/drivers/rides/:rideId/status` - Update ride status

### Rides
- `GET /api/rides/search` - Search for available drivers
- `POST /api/rides/request` - Request a new ride
- `GET /api/rides/:rideId` - Get ride details
- `POST /api/rides/:rideId/cancel` - Cancel a ride
- `POST /api/rides/:rideId/rate` - Rate a completed ride
- `GET /api/rides/history` - Get ride history

### Earnings
- `GET /api/drivers/earnings` - Get earnings summary
- `GET /api/drivers/earnings/history` - Get earnings history

## 🔌 WebSocket Events

### For Riders

**Subscribe to ride updates:**
```javascript
socket.emit('join:ride', { rideId: 'ride-id' });
```

**Events received:**
- `ride:accepted` - Driver accepted the ride
- `ride:arriving` - Driver is arriving
- `ride:started` - Ride has started
- `ride:completed` - Ride completed
- `driver:location` - Driver location update
- `ride:cancelled` - Ride was cancelled

### For Drivers

**Register socket connection:**
```javascript
socket.emit('register', { userId: 'driver-id' });
```

**Send location updates:**
```javascript
socket.emit('driver:location', { 
  rideId: 'ride-id', 
  location: { lat: 40.7128, lng: -74.0060 } 
});
```

**Events received:**
- `ride:new` - New ride request available
- `ride:cancelled` - Rider cancelled the request

## 📊 Database Schema

### Collections

1. **users** - User accounts (riders and drivers)
2. **drivers** - Driver-specific information
3. **rides** - All ride records
4. **savedplaces** - User's favorite locations
5. **paymentmethods** - User payment options
6. **earnings** - Driver earnings records

### Indexes

The application automatically creates the following indexes:
- User email and phone (unique)
- Driver location (geospatial)
- Ride status and timestamps
- Earnings by driver and date

## 🔒 Security Features

- JWT-based authentication
- Password hashing with bcrypt
- Role-based access control (RBAC)
- Input validation with class-validator
- CORS configuration for React Native
- Environment variable protection

## 🧪 Testing

```bash
# Unit tests
npm test

# E2E tests
npm run test:e2e

# Test coverage
npm run test:cov
```

## 📱 React Native Integration

### Install Socket.IO client

```bash
npm install socket.io-client
```

### Connect to WebSocket

```javascript
import io from 'socket.io-client';

const socket = io('http://localhost:3000', {
  auth: {
    token: 'your-jwt-token'
  }
});

// Join a ride room
socket.emit('join:ride', { rideId: 'ride-id' });

// Listen for updates
socket.on('ride:update', (data) => {
  console.log('Ride updated:', data);
});
```

### Make API Calls

```javascript
const API_URL = 'http://localhost:3000';

// Login
const login = async (email, password) => {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  return response.json();
};

// Request a ride
const requestRide = async (token, rideData) => {
  const response = await fetch(`${API_URL}/api/rides/request`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify(rideData)
  });
  return response.json();
};
```

## 🚀 Deployment

### Using Docker

```bash
# Build and run with Docker Compose
docker-compose up -d

# Scale the backend service
docker-compose up -d --scale backend=3
```

### Environment Variables for Production

Make sure to set these in production:
- `NODE_ENV=production`
- `JWT_SECRET` - Use a strong, random secret
- `MONGODB_URI` - Your production MongoDB connection string
- Update CORS origin to your React Native app's domain

## 📈 Performance Optimization

- Database indexing for fast queries
- Connection pooling for MongoDB
- Redis caching (ready to implement)
- Pagination for large datasets
- Geospatial queries for location-based features

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the UNLICENSED License.

## 🐛 Known Issues

- Geospatial queries require MongoDB with geospatial support
- WebSocket authentication requires proper JWT token handling
- Payment integration is a placeholder (integrate with Stripe/PayPal)

## 🔮 Future Enhancements

- [ ] Stripe payment integration
- [ ] SMS verification with Twilio
- [ ] Push notifications with Firebase
- [ ] Advanced analytics dashboard
- [ ] Surge pricing algorithm
- [ ] Driver background check integration
- [ ] Multi-language support
- [ ] Admin panel

## 📞 Support

For support, email support@example.com or create an issue in the repository.

## 🙏 Acknowledgments

- NestJS framework
- MongoDB for database
- Socket.IO for real-time features
- Swagger for API documentation
