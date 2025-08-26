import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

export const POST: RequestHandler = async ({ request }) => {
	try {
		const { messages } = await request.json();

		// 여기에 실제 AI API 호출 로직을 구현하세요
		// 예: OpenAI API, Claude API 등

		// 현재는 모의 응답을 반환합니다
		await new Promise((resolve) => setTimeout(resolve, 1000 + Math.random() * 2000));

		const mockResponse = `안녕하세요! 당신의 메시지 "${messages[messages.length - 1].content}"에 대한 응답입니다. 

이것은 ChatGPT와 유사한 인터페이스의 데모 버전입니다. 실제 AI 응답을 받으려면 OpenAI API 키를 설정하고 이 엔드포인트를 수정해야 합니다.`;

		return json({
			message: mockResponse
		});
	} catch (error) {
		console.error('Chat API error:', error);
		return json({ error: 'Failed to process chat message' }, { status: 500 });
	}
};
