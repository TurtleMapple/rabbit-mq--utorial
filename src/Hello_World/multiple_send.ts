#!/usr/bin/env node

import * as amqp from 'amqplib';

async function sendMultipleMessages(): Promise<void> {
    try {
        const connection = await amqp.connect('amqp://localhost');
        const channel = await connection.createChannel();
        
        const queue = 'hello';
        const messageCount = 20;
        
        await channel.assertQueue(queue, { durable: false });
        
        // Kirim beberapa pesan
        for (let i = 1; i <= messageCount; i++) {
            const msg = `Hello World! Message ${i}`;
            channel.sendToQueue(queue, Buffer.from(msg));
            console.log(" [x] Sent '%s'", msg);
        }
        
        await channel.close();
        await connection.close();
        
    } catch (error) {
        console.error('Error:', error);
        process.exit(1);
    }
}

sendMultipleMessages();