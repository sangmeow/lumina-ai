<script lang="ts">
	import { onMount } from 'svelte';
	import Sidebar from '$lib/components/Sidebar.svelte';
	import ChatMessage from '$lib/components/ChatMessage.svelte';
	import ChatInput from '$lib/components/ChatInput.svelte';
	import { currentSession, addMessage, isLoading, createNewSession } from '$lib/stores/chat';

	let messagesContainer: HTMLDivElement;

	onMount(() => {
		// 첫 번째 세션 생성
		if (!$currentSession) {
			createNewSession();
		}
	});

	async function handleSendMessage(userMessage: string) {
		// 메시지를 전송한 세션의 uuid 값
		const activeSession = $currentSession?.id;

		// 사용자 메시지 추가
		addMessage(activeSession, { role: 'user', content: userMessage });

		// 로딩 상태 설정
		isLoading.set(true);

		// 스크롤을 아래로
		scrollToBottom();

		try {
			// API 호출
			const response = await fetch('/api/chat', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json'
				},
				body: JSON.stringify({
					messages: $currentSession?.messages || []
					// messages: userMessage
				})
			});

			if (!response.ok) {
				throw new Error('Failed to send message');
			}

			const data = await response.json();

			// AI 응답 추가
			addMessage(activeSession, { role: 'assistant', content: data.message });
		} catch (error) {
			console.error('Error sending message:', error);
			addMessage(activeSession, {
				role: 'assistant',
				content: '죄송합니다. 오류가 발생했습니다. 다시 시도해 주세요.'
			});
		} finally {
			isLoading.set(false);
			scrollToBottom();
		}
	}

	function scrollToBottom() {
		setTimeout(() => {
			if (messagesContainer) {
				messagesContainer.scrollTop = messagesContainer.scrollHeight;
			}
		}, 100);
	}

	// 메시지가 업데이트될 때마다 스크롤
	$: if ($currentSession?.messages) {
		scrollToBottom();
	}
</script>

<svelte:head>
	<title>루미나 AI</title>
</svelte:head>

<main class="main">
	<Sidebar />

	<div class="chat-area">
		<div class="messages" bind:this={messagesContainer}>
			{#if $currentSession?.messages.length === 0}
				<div class="welcome">
					<h1>ChatGPT</h1>
					<p>무엇을 도와드릴까요?</p>
				</div>
			{:else}
				{#each $currentSession?.messages || [] as message (message.id)}
					<ChatMessage {message} />
				{/each}

				{#if $isLoading}
					<div class="typing-indicator">
						<div class="message assistant">
							<div class="message-content">
								<div class="message-avatar">
									<div class="avatar assistant-avatar">
										<svg
											width="16"
											height="16"
											viewBox="0 0 24 24"
											fill="none"
											xmlns="http://www.w3.org/2000/svg"
										>
											<path
												d="M12 2L2 7L12 12L22 7L12 2Z"
												stroke="currentColor"
												stroke-width="1.5"
												stroke-linejoin="round"
											/>
											<path
												d="M2 17L12 22L22 17"
												stroke="currentColor"
												stroke-width="1.5"
												stroke-linejoin="round"
											/>
											<path
												d="M2 12L12 17L22 12"
												stroke="currentColor"
												stroke-width="1.5"
												stroke-linejoin="round"
											/>
										</svg>
									</div>
								</div>
								<div class="typing-dots">
									<span></span>
									<span></span>
									<span></span>
								</div>
							</div>
						</div>
					</div>
				{/if}
			{/if}
		</div>

		<ChatInput onsend={handleSendMessage} />
	</div>
</main>

<style>
	.main {
		display: flex;
		height: 100vh;
		width: 100%;
	}

	.chat-area {
		flex: 1;
		display: flex;
		flex-direction: column;
	}

	.messages {
		flex: 1;
		overflow-y: auto;
		scroll-behavior: smooth;
	}

	.welcome {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		height: 100%;
		text-align: center;
		padding: 20px;
	}

	.welcome h1 {
		font-size: 32px;
		margin-bottom: 16px;
	}

	.welcome p {
		font-size: 16px;
	}

	.typing-indicator .message {
		padding: 16px 0;
	}

	.typing-indicator .message-content {
		max-width: 768px;
		margin: 0 auto;
		display: flex;
		gap: 16px;
		padding: 0 16px;
	}

	.typing-indicator .message-avatar {
		flex-shrink: 0;
	}

	.typing-indicator .avatar {
		width: 32px;
		height: 32px;
		border-radius: 2px;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.typing-dots {
		display: flex;
		align-items: center;
		gap: 4px;
		padding: 8px 0;
	}

	.typing-dots span {
		width: 8px;
		height: 8px;
		border-radius: 50%;
		background: #8e8ea0;
		animation: typing 1.4s infinite ease-in-out;
	}

	.typing-dots span:nth-child(2) {
		animation-delay: 0.2s;
	}

	.typing-dots span:nth-child(3) {
		animation-delay: 0.4s;
	}

	@keyframes typing {
		0%,
		60%,
		100% {
			transform: translateY(0);
			opacity: 0.4;
		}
		30% {
			transform: translateY(-10px);
			opacity: 1;
		}
	}
</style>
