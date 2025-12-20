# Uber Clone API Test Collection

## Base URL
```
http://localhost:3000
```

## Variables
- `{{baseUrl}}` = http://localhost:3000
- `{{token}}` = Your JWT token after login
- `{{userId}}` = User ID from registration/login
- `{{rideId}}` = Ride ID from ride creation

---

## 1. Authentication

### 1.1 Register Rider
**POST** `/auth/signup`

```json
{
  "email": "rider@example.com",
  "password": "password123",
  "phone": "+15551234567",
  "fullName": "John Doe",
  "role": "rider"
}
```

### 1.2 Register Driver
**POST** `/auth/signup`

```json
{
  "email": "driver@example.com",
  "password": "password123",
  "phone": "+15559876543",
  "fullName": "Jane Smith",
  "role": "driver"
}
```

### 1.3 Login
**POST** `/auth/login`

```json
{
  "email": "rider@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "user-id",
    "email": "rider@example.com",
    "role": "rider"
  }
}
```

---

## 2. User Profile

### 2.1 Get Profile
**GET** `/api/users/profile`

**Headers:**
```
Authorization: Bearer {{token}}
```

### 2.2 Update Profile
**PATCH** `/api/users/profile`

**Headers:**
```
Authorization: Bearer {{token}}
```

**Body:**
```json
{
  "fullName": "John Updated Doe",
  "phone": "+15551234567"
}
```

---

## 3. Saved Places

### 3.1 Get Saved Places
**GET** `/api/users/saved-places`

**Headers:**
```
Authorization: Bearer {{token}}
```

### 3.2 Add Saved Place
**POST** `/api/users/saved-places`

**Headers:**
```
Authorization: Bearer {{token}}
```

**Body:**
```json
{
  "name": "Home",
  "address": "123 Main St, New York, NY",
  "location": {
    "type": "Point",
    "coordinates": [-74.0060, 40.7128]
  }
}
```

### 3.3 Delete Saved Place
**DELETE** `/api/users/saved-places/:id`

**Headers:**
```
Authorization: Bearer {{token}}
```

---

## 4. Payment Methods

### 4.1 Get Payment Methods
**GET** `/api/users/payment-methods`

**Headers:**
```
Authorization: Bearer {{token}}
```

### 4.2 Add Payment Method
**POST** `/api/users/payment-methods`

**Headers:**
```
Authorization: Bearer {{token}}
```

**Body:**
```json
{
  "type": "card",
  "cardLastFour": "4242",
  "cardBrand": "Visa",
  "cardExpiry": "12/2025",
  "isDefault": true,
  "cardToken": "tok_visa_4242"
}
```

### 4.3 Set Default Payment Method
**PATCH** `/api/users/payment-methods/:id/set-default`

**Headers:**
```
Authorization: Bearer {{token}}
```

### 4.4 Delete Payment Method
**DELETE** `/api/users/payment-methods/:id`

**Headers:**
```
Authorization: Bearer {{token}}
```

---

## 5. Driver Registration

### 5.1 Register as Driver
**POST** `/api/drivers/register`

**Headers:**
```
Authorization: Bearer {{token}}
```

**Body:**
```json
{
  "licenseNumber": "DL123456",
  "vehicleMake": "Toyota",
  "vehicleModel": "Camry",
  "vehicleYear": 2022,
  "vehicleColor": "Black",
  "licensePlate": "ABC123",
  "vehicleType": "economy",
  "seats": 4
}
```

### 5.2 Update Driver Status (Online/Offline)
**PATCH** `/api/drivers/status`

**Headers:**
```
Authorization: Bearer {{token}}
```

**Body:**
```json
{
  "isOnline": true,
  "currentLocation": {
    "type": "Point",
    "coordinates": [-74.0060, 40.7128]
  }
}
```

---

## 6. Rides (Rider)

### 6.1 Search for Drivers
**GET** `/api/rides/search?pickup_lat=40.7128&pickup_lng=-74.0060&dropoff_lat=40.7580&dropoff_lng=-73.9855&vehicle_type=economy`

**Headers:**
```
Authorization: Bearer {{token}}
```

### 6.2 Request a Ride
**POST** `/api/rides/request`

**Headers:**
```
Authorization: Bearer {{token}}
```

**Body:**
```json
{
  "pickupAddress": "123 Main St, New York, NY",
  "pickupLocation": {
    "type": "Point",
    "coordinates": [-74.0060, 40.7128]
  },
  "dropoffAddress": "456 Oak Ave, New York, NY",
  "dropoffLocation": {
    "type": "Point",
    "coordinates": [-73.9855, 40.7580]
  },
  "vehicleType": "economy",
  "paymentMethodId": "payment-method-id"
}
```

### 6.3 Get Ride Details
**GET** `/api/rides/:rideId`

**Headers:**
```
Authorization: Bearer {{token}}
```

### 6.4 Cancel Ride
**POST** `/api/rides/:rideId/cancel`

**Headers:**
```
Authorization: Bearer {{token}}
```

**Body:**
```json
{
  "reason": "Changed plans"
}
```

### 6.5 Rate Ride
**POST** `/api/rides/:rideId/rate`

**Headers:**
```
Authorization: Bearer {{token}}
```

**Body:**
```json
{
  "rating": 5,
  "feedback": "Great driver!"
}
```

### 6.6 Get Ride History
**GET** `/api/rides/history?page=1&limit=10`

**Headers:**
```
Authorization: Bearer {{token}}
```

---

## 7. Rides (Driver)

### 7.1 Get Nearby Rides
**GET** `/api/drivers/nearby-rides?lat=40.7128&lng=-74.0060&radius_km=5`

**Headers:**
```
Authorization: Bearer {{token}}
```

### 7.2 Accept Ride
**POST** `/api/drivers/rides/:rideId/accept`

**Headers:**
```
Authorization: Bearer {{token}}
```

### 7.3 Update Ride Status
**PATCH** `/api/drivers/rides/:rideId/status`

**Headers:**
```
Authorization: Bearer {{token}}
```

**Body:**
```json
{
  "status": "arriving",
  "currentLocation": {
    "type": "Point",
    "coordinates": [-74.0060, 40.7128]
  }
}
```

**Status Flow:**
- `accepted` → `arriving` → `in_progress` → `completed`

---

## 8. Driver Earnings

### 8.1 Get Earnings Summary
**GET** `/api/drivers/earnings?period=daily&start_date=2024-01-01&end_date=2024-12-31`

**Headers:**
```
Authorization: Bearer {{token}}
```

**Query Parameters:**
- `period`: daily | weekly | monthly
- `start_date`: ISO date string (optional)
- `end_date`: ISO date string (optional)

### 8.2 Get Earnings History
**GET** `/api/drivers/earnings/history?start_date=2024-01-01&end_date=2024-12-31`

**Headers:**
```
Authorization: Bearer {{token}}
```

---

## 9. WebSocket Events

### Connection
```javascript
const socket = io('http://localhost:3000', {
  auth: {
    token: 'YOUR_JWT_TOKEN'
  }
});
```

### Register User
```javascript
socket.emit('register', { userId: 'user-id' });
```

### Join Ride Room
```javascript
socket.emit('join:ride', { rideId: 'ride-id' });
```

### Send Driver Location
```javascript
socket.emit('driver:location', {
  rideId: 'ride-id',
  location: { lat: 40.7128, lng: -74.0060 }
});
```

### Listen for Events
```javascript
// Ride updates
socket.on('ride:update', (data) => {
  console.log('Ride updated:', data);
});

// Ride accepted
socket.on('ride:accepted', (data) => {
  console.log('Driver accepted:', data);
});

// Driver location
socket.on('driver:location', (data) => {
  console.log('Driver location:', data);
});

// New ride request (for drivers)
socket.on('ride:new', (data) => {
  console.log('New ride request:', data);
});
```

---

## Testing Tips

1. **Use Postman or Thunder Client** for easy API testing
2. **Save the token** from login response for authenticated requests
3. **Test the flow**: Register → Login → Create Profile → Request Ride
4. **Test WebSockets** using Socket.IO client or browser console
5. **Check Swagger docs** at http://localhost:3000/api for interactive testing

## Common Response Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request (validation error)
- `401` - Unauthorized (missing or invalid token)
- `403` - Forbidden (insufficient permissions)
- `404` - Not Found
- `500` - Internal Server Error
