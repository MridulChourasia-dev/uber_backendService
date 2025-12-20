import {
    WebSocketGateway,
    WebSocketServer,
    SubscribeMessage,
    OnGatewayConnection,
    OnGatewayDisconnect,
    ConnectedSocket,
    MessageBody,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { UseGuards } from '@nestjs/common';
import { WsJwtGuard } from '../auth/guards/ws-jwt.guard';

interface LocationUpdate {
    lat: number;
    lng: number;
}

@WebSocketGateway({
    cors: {
        origin: '*',
    },
})
export class RidesGateway implements OnGatewayConnection, OnGatewayDisconnect {
    @WebSocketServer()
    server: Server;

    private userSockets: Map<string, string> = new Map(); // userId -> socketId

    handleConnection(client: Socket) {
        console.log(`Client connected: ${client.id}`);
    }

    handleDisconnect(client: Socket) {
        console.log(`Client disconnected: ${client.id}`);
        // Remove from userSockets
        for (const [userId, socketId] of this.userSockets.entries()) {
            if (socketId === client.id) {
                this.userSockets.delete(userId);
                break;
            }
        }
    }

    @UseGuards(WsJwtGuard)
    @SubscribeMessage('register')
    handleRegister(
        @ConnectedSocket() client: Socket,
        @MessageBody() data: { userId: string },
    ) {
        this.userSockets.set(data.userId, client.id);
        console.log(`User ${data.userId} registered with socket ${client.id}`);
        return { event: 'registered', data: { success: true } };
    }

    @UseGuards(WsJwtGuard)
    @SubscribeMessage('driver:location')
    handleDriverLocation(
        @ConnectedSocket() client: Socket,
        @MessageBody() data: { rideId: string; location: LocationUpdate },
    ) {
        // Broadcast driver location to the ride room
        this.server.to(`ride:${data.rideId}`).emit('driver:location', {
            location: data.location,
            timestamp: new Date(),
        });
    }

    @UseGuards(WsJwtGuard)
    @SubscribeMessage('join:ride')
    handleJoinRide(
        @ConnectedSocket() client: Socket,
        @MessageBody() data: { rideId: string },
    ) {
        client.join(`ride:${data.rideId}`);
        console.log(`Client ${client.id} joined ride ${data.rideId}`);
        return { event: 'joined', data: { rideId: data.rideId } };
    }

    @UseGuards(WsJwtGuard)
    @SubscribeMessage('leave:ride')
    handleLeaveRide(
        @ConnectedSocket() client: Socket,
        @MessageBody() data: { rideId: string },
    ) {
        client.leave(`ride:${data.rideId}`);
        console.log(`Client ${client.id} left ride ${data.rideId}`);
    }

    // Server-side methods to emit events
    emitRideUpdate(rideId: string, data: any) {
        this.server.to(`ride:${rideId}`).emit('ride:update', data);
    }

    emitRideAccepted(rideId: string, driverData: any) {
        this.server.to(`ride:${rideId}`).emit('ride:accepted', driverData);
    }

    emitRideStarted(rideId: string) {
        this.server.to(`ride:${rideId}`).emit('ride:started', {
            timestamp: new Date(),
        });
    }

    emitRideCompleted(rideId: string, data: any) {
        this.server.to(`ride:${rideId}`).emit('ride:completed', data);
    }

    emitRideCancelled(rideId: string, reason: string) {
        this.server.to(`ride:${rideId}`).emit('ride:cancelled', {
            reason,
            timestamp: new Date(),
        });
    }

    emitNewRideRequest(driverId: string, rideData: any) {
        const socketId = this.userSockets.get(driverId);
        if (socketId) {
            this.server.to(socketId).emit('ride:new', rideData);
        }
    }

    notifyDriverArriving(rideId: string, eta: number) {
        this.server.to(`ride:${rideId}`).emit('ride:arriving', {
            eta,
            timestamp: new Date(),
        });
    }
}
