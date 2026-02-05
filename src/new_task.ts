#!/usr/bin/env node

import * as amqp from 'amqplib';

async function sendTask(): Promise<void> {
    try {
        const connection = await amqp.connect('amqp://localhost');
        const channel = await connection.createChannel();
        
        const queue = 'task_queue';
        const msg = process.argv.slice(2).join(' ') || "Hello World!";
        
        await channel.assertQueue(queue, { durable: true });
        
        channel.sendToQueue(queue, Buffer.from(msg), { persistent: true });
        console.log(" [x] Sent '%s'", msg);
        
        setTimeout(() => {
            connection.close();
            process.exit(0);
        }, 500);
        
    } catch (error) {
        console.error('Error:', error);
        process.exit(1);
    }
}

sendTask();