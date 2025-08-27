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

export function addMessage(
	currentSessionUuid: string | undefined,
	message: Omit<Message, 'id' | 'timestamp'>
) {
	// 질문을 한 세션의 uuid값은 필수
	if (!currentSessionUuid) {
		console.warn('currentSessionUuid is required');
		return;
	}

	const newMessage: Message = {
		...message,
		id: crypto.randomUUID(),
		timestamp: new Date()
	};

	// sessions store에서 해당 UUID를 가진 세션 찾아서 업데이트
	sessions.update((sessionsList) => {
		return sessionsList.map((session) => {
			if (session.id === currentSessionUuid) {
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

				// currentSession도 업데이트 (현재 활성 세션인 경우)
				currentSession.update((current) => {
					if (current && current.id === currentSessionUuid) {
						return updatedSession;
					}
					return current;
				});

				return updatedSession;
			}
			return session;
		});
	});
}
