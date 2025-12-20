# Deployment Guide - Uber Clone Backend

This guide covers deploying the Uber Clone backend to various platforms.

## 📋 Pre-Deployment Checklist

- [ ] All environment variables configured
- [ ] Database connection tested
- [ ] Build successful (`npm run build`)
- [ ] Docker images built and tested
- [ ] SSL certificates ready (for production)
- [ ] Domain name configured (if applicable)
- [ ] Backup strategy in place
- [ ] Monitoring tools configured

## 🐳 Docker Deployment (Recommended)

### Local Docker Deployment

```bash
# 1. Build and start all services
docker-compose up -d --build

# 2. Check service status
docker-compose ps

# 3. View logs
docker-compose logs -f

# 4. Stop services
docker-compose down

# 5. Remove volumes (clean slate)
docker-compose down -v
```

### Production Docker Deployment

1. **Update docker-compose.yml for production:**

```yaml
version: '3.8'

services:
  mongodb:
    image: mongo:7.0
    restart: always
    environment:
      MONGO_INITDB_ROOT_USERNAME: ${MONGO_USERNAME}
      MONGO_INITDB_ROOT_PASSWORD: ${MONGO_PASSWORD}
    volumes:
      - mongodb_data:/data/db
    networks:
      - uber-network

  redis:
    image: redis:7-alpine
    restart: always
    volumes:
      - redis_data:/data
    networks:
      - uber-network

  backend:
    build:
      context: .
      dockerfile: Dockerfile
    restart: always
    ports:
      - "3000:3000"
    environment:
      NODE_ENV: production
      MONGODB_URI: ${MONGODB_URI}
      JWT_SECRET: ${JWT_SECRET}
    depends_on:
      - mongodb
      - redis
    networks:
      - uber-network

volumes:
  mongodb_data:
  redis_data:

networks:
  uber-network:
    driver: bridge
```

2. **Create production .env file:**

```bash
NODE_ENV=production
PORT=3000
MONGODB_URI=mongodb://username:password@mongodb:27017/uber_clone?authSource=admin
JWT_SECRET=your-very-secure-secret-key-min-32-characters
JWT_EXPIRES_IN=7d
```

3. **Deploy:**

```bash
docker-compose -f docker-compose.prod.yml up -d
```

## ☁️ Cloud Deployment Options

### Option 1: AWS Deployment

#### Using AWS ECS (Elastic Container Service)

1. **Push Docker image to ECR:**

```bash
# Login to ECR
aws ecr get-login-password --region us-east-1 | docker login --username AWS --password-stdin <account-id>.dkr.ecr.us-east-1.amazonaws.com

# Build and tag image
docker build -t uber-clone-backend .
docker tag uber-clone-backend:latest <account-id>.dkr.ecr.us-east-1.amazonaws.com/uber-clone-backend:latest

# Push image
docker push <account-id>.dkr.ecr.us-east-1.amazonaws.com/uber-clone-backend:latest
```

2. **Set up MongoDB Atlas:**
   - Create cluster at https://cloud.mongodb.com
   - Get connection string
   - Update MONGODB_URI in environment

3. **Create ECS Task Definition:**
   - Use the pushed Docker image
   - Set environment variables
   - Configure port mappings (3000)

4. **Create ECS Service:**
   - Use Fargate or EC2 launch type
   - Configure load balancer
   - Set auto-scaling rules

#### Using AWS Elastic Beanstalk

```bash
# Install EB CLI
pip install awsebcli

# Initialize EB application
eb init -p docker uber-clone-backend

# Create environment
eb create uber-clone-production

# Deploy
eb deploy

# Open application
eb open
```

### Option 2: Google Cloud Platform (GCP)

#### Using Cloud Run

```bash
# Build and push to Google Container Registry
gcloud builds submit --tag gcr.io/PROJECT_ID/uber-clone-backend

# Deploy to Cloud Run
gcloud run deploy uber-clone-backend \
  --image gcr.io/PROJECT_ID/uber-clone-backend \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated \
  --set-env-vars "NODE_ENV=production,JWT_SECRET=your-secret"
```

### Option 3: Microsoft Azure

#### Using Azure Container Instances

```bash
# Login to Azure
az login

# Create resource group
az group create --name uber-clone-rg --location eastus

# Create container registry
az acr create --resource-group uber-clone-rg --name ubercloneacr --sku Basic

# Build and push image
az acr build --registry ubercloneacr --image uber-clone-backend:latest .

# Deploy container
az container create \
  --resource-group uber-clone-rg \
  --name uber-clone-backend \
  --image ubercloneacr.azurecr.io/uber-clone-backend:latest \
  --dns-name-label uber-clone-api \
  --ports 3000
```

### Option 4: DigitalOcean

#### Using App Platform

1. **Connect GitHub repository**
2. **Configure build settings:**
   - Build Command: `npm run build`
   - Run Command: `npm run start:prod`
3. **Set environment variables**
4. **Deploy**

#### Using Droplets

```bash
# SSH into droplet
ssh root@your-droplet-ip

# Install Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sh get-docker.sh

# Install Docker Compose
curl -L "https://github.com/docker/compose/releases/download/v2.20.0/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
chmod +x /usr/local/bin/docker-compose

# Clone repository
git clone <your-repo-url>
cd uber-clone-backend

# Create .env file
nano .env

# Start services
docker-compose up -d
```

### Option 5: Heroku

```bash
# Login to Heroku
heroku login

# Create app
heroku create uber-clone-backend

# Add MongoDB addon
heroku addons:create mongolab:sandbox

# Set environment variables
heroku config:set NODE_ENV=production
heroku config:set JWT_SECRET=your-secret-key

# Deploy
git push heroku main

# Open app
heroku open
```

## 🗄️ Database Deployment

### MongoDB Atlas (Recommended)

1. **Create account:** https://cloud.mongodb.com
2. **Create cluster:**
   - Choose cloud provider (AWS, GCP, Azure)
   - Select region
   - Choose tier (M0 free tier for testing)
3. **Configure network access:**
   - Add IP addresses or allow all (0.0.0.0/0)
4. **Create database user**
5. **Get connection string:**
   ```
   mongodb+srv://username:password@cluster.mongodb.net/uber_clone?retryWrites=true&w=majority
   ```
6. **Update MONGODB_URI in .env**

### Self-Hosted MongoDB

```bash
# Using Docker
docker run -d \
  --name mongodb \
  -p 27017:27017 \
  -e MONGO_INITDB_ROOT_USERNAME=admin \
  -e MONGO_INITDB_ROOT_PASSWORD=password \
  -v mongodb_data:/data/db \
  mongo:7.0
```

## 🔴 Redis Deployment

### Redis Cloud (Recommended)

1. **Create account:** https://redis.com/try-free
2. **Create database**
3. **Get connection details**
4. **Update REDIS_HOST and REDIS_PORT**

### Self-Hosted Redis

```bash
# Using Docker
docker run -d \
  --name redis \
  -p 6379:6379 \
  -v redis_data:/data \
  redis:7-alpine
```

## 🔒 SSL/HTTPS Setup

### Using Let's Encrypt with Nginx

1. **Install Certbot:**

```bash
sudo apt-get update
sudo apt-get install certbot python3-certbot-nginx
```

2. **Get SSL certificate:**

```bash
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
```

3. **Nginx configuration:**

```nginx
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name yourdomain.com www.yourdomain.com;

    ssl_certificate /etc/letsencrypt/live/yourdomain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/yourdomain.com/privkey.pem;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }

    # WebSocket support
    location /socket.io/ {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host $host;
    }
}
```

## 📊 Monitoring & Logging

### Sentry (Error Tracking)

```bash
npm install @sentry/node

# In main.ts
import * as Sentry from '@sentry/node';

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  environment: process.env.NODE_ENV,
});
```

### PM2 (Process Manager)

```bash
# Install PM2
npm install -g pm2

# Start application
pm2 start dist/main.js --name uber-clone-backend

# Save PM2 configuration
pm2 save

# Set up auto-restart on reboot
pm2 startup
```

### Logging with Winston

```bash
npm install winston

# Configure in main.ts
import { WinstonModule } from 'nest-winston';
import * as winston from 'winston';

const app = await NestFactory.create(AppModule, {
  logger: WinstonModule.createLogger({
    transports: [
      new winston.transports.File({ filename: 'error.log', level: 'error' }),
      new winston.transports.File({ filename: 'combined.log' }),
    ],
  }),
});
```

## 🔄 CI/CD Pipeline

### GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v2

      - name: Build Docker image
        run: docker build -t uber-clone-backend .

      - name: Push to Docker Hub
        run: |
          echo ${{ secrets.DOCKER_PASSWORD }} | docker login -u ${{ secrets.DOCKER_USERNAME }} --password-stdin
          docker tag uber-clone-backend ${{ secrets.DOCKER_USERNAME }}/uber-clone-backend:latest
          docker push ${{ secrets.DOCKER_USERNAME }}/uber-clone-backend:latest

      - name: Deploy to server
        uses: appleboy/ssh-action@master
        with:
          host: ${{ secrets.SERVER_HOST }}
          username: ${{ secrets.SERVER_USERNAME }}
          key: ${{ secrets.SSH_PRIVATE_KEY }}
          script: |
            cd /app/uber-clone-backend
            docker-compose pull
            docker-compose up -d
```

## 🧪 Post-Deployment Testing

```bash
# Health check
curl https://your-domain.com/api

# Test authentication
curl -X POST https://your-domain.com/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'

# Test WebSocket
# Use Socket.IO client to connect to wss://your-domain.com
```

## 📈 Scaling Strategies

### Horizontal Scaling

```bash
# Scale backend service
docker-compose up -d --scale backend=3

# Use load balancer (Nginx, HAProxy, AWS ALB)
```

### Database Scaling

- Enable MongoDB replica sets
- Use read replicas
- Implement sharding for large datasets

### Caching

- Implement Redis caching
- Cache frequently accessed data
- Use CDN for static assets

## 🔐 Security Checklist

- [ ] Use HTTPS/SSL
- [ ] Set strong JWT_SECRET
- [ ] Enable rate limiting
- [ ] Use environment variables for secrets
- [ ] Implement CORS properly
- [ ] Enable MongoDB authentication
- [ ] Use firewall rules
- [ ] Regular security updates
- [ ] Implement API rate limiting
- [ ] Use helmet.js for security headers

## 📞 Support

For deployment issues:
1. Check application logs
2. Verify environment variables
3. Test database connectivity
4. Check firewall rules
5. Review cloud provider documentation

---

**Happy Deploying! 🚀**
