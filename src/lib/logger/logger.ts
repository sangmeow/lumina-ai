// src/lib/logger.ts 수정
import winston from 'winston';
import 'winston-daily-rotate-file';

const logger = winston.createLogger({
	level: 'info',
	format: winston.format.combine(winston.format.timestamp(), winston.format.json()),
	transports: [
		new winston.transports.DailyRotateFile({
			filename: 'logs/application-%DATE%.log',
			datePattern: 'YYYY-MM-DD-HH',
			maxSize: '10m',
			maxFiles: '14d'
		}),
		new winston.transports.DailyRotateFile({
			filename: 'logs/error-%DATE%.log',
			datePattern: 'YYYY-MM-DD-HH',
			level: 'error',
			maxSize: '10m',
			maxFiles: '30d'
		})
	]
});

export default logger;
