#!/usr/bin/env node

import * as amqp from 'amqplib';

async function receiveMessages(): Promise<void> {
    try {
        const connection = await amqp.connect('amqp://localhost');
        const channel = await connection.createChannel();
        
        const queue = 'hello';
        
        await channel.assertQueue(queue, { durable: false });
        
        console.log(" [*] Waiting for messages in %s. To exit press CTRL+C", queue);
        
        await channel.consume(queue, (msg: amqp.ConsumeMessage | null) => {
            if (msg) {
                console.log(" [x] Received %s", msg.content.toString());
                console.log(" [x] Processing...");
                
                // Task berat: simulasi pemrosesan data
                let result = 0;
                for (let i = 0; i < 1000000000; i++) {
                    result += Math.sqrt(i);
                }
                
                // Simulasi delay 3 detik
                setTimeout(() => {
                    console.log(" [x] Done processing. Result: " + result.toFixed(2));
                }, 3000);
            }
        }, { noAck: true });
        
    } catch (error) {
        console.error('Error:', error);
        process.exit(1);
    }
}

receiveMessages();