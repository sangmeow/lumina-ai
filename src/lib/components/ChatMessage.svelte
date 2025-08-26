<script lang="ts">
	import type { Message } from '$lib/types/chat';

	export let message: Message;
</script>

<div
	class="message"
	class:user={message.role === 'user'}
	class:assistant={message.role === 'assistant'}
>
	<div class="message-content">
		<div class="message-avatar">
			{#if message.role === 'user'}
				<div class="avatar user-avatar">상명</div>
			{:else}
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
			{/if}
		</div>
		<div class="message-text">
			{message.content}
		</div>
	</div>
</div>

<style>
	.message {
		padding: 16px 0;
	}

	.message-content {
		max-width: 768px;
		margin: 0 auto;
		display: flex;
		gap: 16px;
		padding: 0 16px;
	}

	.message-avatar {
		flex-shrink: 0;
	}

	.avatar {
		width: 32px;
		height: 32px;
		border-radius: 2px;
		display: flex;
		align-items: center;
		justify-content: center;
		font-size: 12px;
		font-weight: 600;
	}

	.user-avatar {
		background: #e11584;
		color: whitesmoke;
	}

	.assistant-avatar {
		background: #343434;
		color: whitesmoke;
	}

	.message-text {
		flex: 1;
		line-height: 1.6;
		white-space: pre-wrap;
		word-wrap: break-word;
		font-size: 14px;
		color: whitesmoke;
	}
</style>
