import { Kafka } from "kafkajs";

const kafka = new Kafka({
  clientId: "fleet-simulator",
  brokers: ["localhost:9092"],
});

const producer = kafka.producer();

const vehicles = [
  { id: "truck-101", type: "truck", lat: 19.076, lng: 72.8777, speed: 40 },
  { id: "truck-102", type: "truck", lat: 19.08, lng: 72.88, speed: 55 },
  { id: "drone-alpha", type: "drone", lat: 19.07, lng: 72.87, speed: 120 },
  { id: "drone-beta", type: "drone", lat: 19.072, lng: 72.872, speed: 110 },
  { id: "scooter-1", type: "other", lat: 19.075, lng: 72.875, speed: 30 },
];

async function run() {
  await producer.connect();
  console.log("🚀 Simulation started with Manual Partitioning...");

  setInterval(async () => {
    const messages = vehicles.map((v) => {
      v.lat += (Math.random() - 0.5) * 0.001;
      v.lng += (Math.random() - 0.5) * 0.001;

      let targetPartition = 2;
      if (v.type === "truck") targetPartition = 0;
      if (v.type === "drone") targetPartition = 1;

      return {
        key: v.id,
        value: JSON.stringify(v),
        partition: targetPartition,
      };
    });

    await producer.send({
      topic: "vehicle-updates",
      messages,
    });

    console.log("📡 Sent: Trucks -> P0 | Drones -> P1 | Others -> P2");
  }, 2000);
}

run().catch(console.error);
