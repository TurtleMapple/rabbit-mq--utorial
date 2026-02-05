#!/usr/bin/env node

import * as amqp from 'amqplib';

async function sendMessage(): Promise<void> {
    try {
        const connection = await amqp.connect('amqp://localhost');
        const channel = await connection.createChannel();
        
        const queue = 'hello';
        const msg = 'Hello World!';
        
        await channel.assertQueue(queue, { durable: false });
        
        channel.sendToQueue(queue, Buffer.from(msg));
        console.log(" [x] Sent %s", msg);
        
        await channel.close();
        await connection.close();
        
    } catch (error) {
        console.error('Error:', error);
        process.exit(1);
    }
}

sendMessage();
