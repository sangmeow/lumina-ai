import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import OpenAI from 'openai';
import { OPENAI_API_KEY } from '$env/static/private';
import logger from '$lib/logger/logger';
import type { MessageWithMetadata } from '../../../lib/types/messages';
import type { ChatCompletionMessageParam } from 'openai/resources/chat/completions.js';

const client = new OpenAI({ apiKey: OPENAI_API_KEY });

const cleanMessage = <T extends MessageWithMetadata>(
	messages: T[]
): ChatCompletionMessageParam[] => {
	return messages.map(({ role, content }) => ({ role, content }) as ChatCompletionMessageParam);
};

export const POST: RequestHandler = async ({ request }) => {
	try {
		const messages = cleanMessage((await request.json()).messages);

		logger.info(`User message : ${messages}`);

		const result = await client.chat.completions.create({
			model: 'gpt-4.1',
			messages: messages
		});

		// 현재는 모의 응답을 반환합니다
		// await new Promise((resolve) => setTimeout(resolve, 1000 + Math.random() * 2000));
		// const mockResponse = '';

		if (result.choices[0].message.content) {
			logger.info(`Response message: ${result.choices[0].message.content}`);
			return json({ message: result.choices[0].message.content });
		} else throw json({ error: 'No response from AI server' }, { status: 500 });
	} catch (error) {
		console.error('Chat API error:', error);
		return json({ error: 'Failed to process chat message' }, { status: 500 });
	}
};

/*
	{
		id: 'resp_68aed4a76c30819383108d128467372206234266187d9056',
		object: 'response',
		created_at: 1756288167,
		status: 'completed',
		background: false,
		error: null,
		incomplete_details: null,
		instructions: null,
		max_output_tokens: null,
		max_tool_calls: null,
		model: 'gpt-4.1-2025-04-14',
		output: [
			{
				id: 'msg_68aed4a84ac881938274633b49b3ee3306234266187d9056',
				type: 'message',
				status: 'completed',
				content: [Array],
				role: 'assistant'
			}
		],
		parallel_tool_calls: true,
		previous_response_id: null,
		prompt_cache_key: null,
		reasoning: { effort: null, summary: null },
		safety_identifier: null,
		service_tier: 'default',
		store: true,
		temperature: 1,
		text: { format: { type: 'text' }, verbosity: 'medium' },
		tool_choice: 'auto',
		tools: [],
		top_logprobs: 0,
		top_p: 1,
		truncation: 'disabled',
		usage: {
			input_tokens: 13,
			input_tokens_details: { cached_tokens: 0 },
			output_tokens: 50,
			output_tokens_details: { reasoning_tokens: 0 },
			total_tokens: 63
		},
		user: null,
		metadata: {},
		output_text: '저는 현재 시간을 실시간으로 확인할 수 없습니다. 사용 중인  기기의 시계를 확인하시거나, 스마트폰이나 컴퓨터 화면의 시간을 참고해 주세요. 다른 궁금한 점이 있으시면 언제든 말씀해 주세요!'
	}
*/
