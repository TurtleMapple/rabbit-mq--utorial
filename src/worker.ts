#!/usr/bin/env node

import * as amqp from 'amqplib';

async function startWorker(): Promise<void> {
    try {
        // Koneksi ke RabbitMQ
        const connection = await amqp.connect('amqp://localhost');
        const channel = await connection.createChannel();
        
        const queue = 'task_queue';
        
        // Pastikan queue ada dan durable
        await channel.assertQueue(queue, { durable: true });
        
        console.log(" [*] Waiting for messages in %s. To exit press CTRL+C", queue);
        
        // Consumer dengan manual acknowledgment
        await channel.consume(queue, (msg: amqp.ConsumeMessage | null) => {
            if (msg) {
                const secs = msg.content.toString().split('.').length - 1;
                
                console.log(" [x] Received %s", msg.content.toString());
                
                setTimeout(() => {
                    console.log(" [x] Done");
                    channel.ack(msg);
                }, secs * 1000);
            }
        }, {
            noAck: false
        });
        
    } catch (error) {
        console.error('Error:', error);
        process.exit(1);
    }
}

startWorker();