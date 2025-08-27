export type MessageWithMetadata = {
	role: string;
	content: string;
	id: string;
	timestamp: string;
	[key: string]: any; // 다른 속성들도 허용
};

export type CleanMessage = {
	role: string;
	content: string;
};
