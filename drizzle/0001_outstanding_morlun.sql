CREATE TABLE `facts` (
	`id` int AUTO_INCREMENT NOT NULL,
	`slug` varchar(180) NOT NULL,
	`category` varchar(40) NOT NULL,
	`titleAr` varchar(500) NOT NULL,
	`titleEn` varchar(500) NOT NULL,
	`summaryAr` text NOT NULL,
	`summaryEn` text NOT NULL,
	`imageUrl` text,
	`imageCredit` text,
	`sourceName` varchar(160) NOT NULL,
	`sourceUrl` text NOT NULL,
	`sourceLicense` text,
	`publishedAt` timestamp,
	`refreshedAt` timestamp NOT NULL DEFAULT (now()),
	`isDaily` int NOT NULL DEFAULT 0,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `facts_id` PRIMARY KEY(`id`),
	CONSTRAINT `facts_slug_unique` UNIQUE(`slug`)
);
--> statement-breakpoint
CREATE TABLE `refresh_jobs` (
	`id` int AUTO_INCREMENT NOT NULL,
	`jobName` varchar(100) NOT NULL,
	`scheduleCronTaskUid` varchar(65),
	`lastRunAt` timestamp,
	`lastStatus` varchar(30),
	`lastError` text,
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `refresh_jobs_id` PRIMARY KEY(`id`),
	CONSTRAINT `refresh_jobs_name_unique` UNIQUE(`jobName`)
);
--> statement-breakpoint
CREATE INDEX `facts_category_idx` ON `facts` (`category`);--> statement-breakpoint
CREATE INDEX `facts_refreshed_idx` ON `facts` (`refreshedAt`);--> statement-breakpoint
CREATE INDEX `refresh_jobs_task_uid_idx` ON `refresh_jobs` (`scheduleCronTaskUid`);