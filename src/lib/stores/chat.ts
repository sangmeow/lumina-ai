import { writable } from 'svelte/store';
import type { ChatSession, Message } from '$lib/types/chat';

export const currentSession = writable<ChatSession | null>(null);
export const sessions = writable<ChatSession[]>([]);
export const isLoading = writable<boolean>(false);

export function createNewSession(): ChatSession {
	const session: ChatSession = {
		id: crypto.randomUUID(),
		title: '새로운 대화',
		messages: [],
		createdAt: new Date(),
		updatedAt: new Date()
	};

	sessions.update((s) => [session, ...s]);
	currentSession.set(session);
	return session;
}

export function addMessage(message: Omit<Message, 'id' | 'timestamp'>) {
	const newMessage: Message = {
		...message,
		id: crypto.randomUUID(),
		timestamp: new Date()
	};

	currentSession.update((session) => {
		if (!session) return session;

		const updatedSession = {
			...session,
			messages: [...session.messages, newMessage],
			updatedAt: new Date()
		};

		// 첫 번째 메시지면 제목 업데이트
		if (session.messages.length === 0 && message.role === 'user') {
			updatedSession.title =
				message.content.slice(0, 30) + (message.content.length > 30 ? '...' : '');
		}

		// sessions 스토어도 업데이트
		sessions.update((sessions) =>
			sessions.map((s) => (s.id === updatedSession.id ? updatedSession : s))
		);

		return updatedSession;
	});
}
