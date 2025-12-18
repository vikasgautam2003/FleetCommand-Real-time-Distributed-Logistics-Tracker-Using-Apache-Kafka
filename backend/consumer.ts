import { Kafka } from 'kafkajs';
import { Server } from 'socket.io';
import { createServer } from 'node:http';


const httpServer = createServer();
const io = new Server(httpServer, {
    cors: {
        origin: "*",
    }
})


const kafka = new Kafka({
    clientId: "fleet-dashboard",
    brokers: ["localhost:9092"],
})


const consumer = kafka.consumer({groupId: "dashboard-group"});

async function run() {
    await consumer.connect();
    await consumer.subscribe(
        {
            topic: "vehicle-updates",
            fromBeginning: true,
        }
    );

    httpServer.listen(4000, () => {
        console.log("🌐 WebSocket Server running on port 4000");
    });


    await consumer.run({
        eachMessage: async ({ partition, message }) => {
            if (!message.value) return;
            
            const vehicle = JSON.parse(message.value.toString());

            if (partition === 0)
                console.log(`[PARTITION 0 - TRUCK] ${vehicle.id} is at ${vehicle.lat}`);
            if (partition === 1)
                console.log(`[PARTITION 1 - DRONE] ${vehicle.id} is at ${vehicle.lat}`);
            if (partition === 2)
                console.log(`[PARTITION 2 - OTHER] ${vehicle.id} is at ${vehicle.lat}`);

            io.emit("location-update", vehicle);
        }
    })

};


run();



