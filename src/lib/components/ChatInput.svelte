<script lang="ts">
	import { isLoading } from '$lib/stores/chat';

	interface Props {
		onsend?: (message: string) => void;
	}
	let { onsend }: Props = $props();

	let message = $state('');
	let textarea: HTMLTextAreaElement;

	function handleSubmit() {
		if (message.trim() && !$isLoading) {
			onsend?.(message.trimEnd());
			message = '';
			adjustHeight();
		}
	}

	function handleKeydown(event: KeyboardEvent) {
		if (event.key === 'Enter' && !event.shiftKey) {
			event.preventDefault();
			handleSubmit();
		}
	}

	function adjustHeight() {
		if (textarea) {
			textarea.style.height = 'auto';
			textarea.style.height = Math.min(textarea.scrollHeight, 200) + 'px';
		}
	}

	$effect(() => {
		if (textarea) adjustHeight();
	});
</script>

<div class="input-container">
	<div class="input-wrapper">
		<textarea
			bind:this={textarea}
			bind:value={message}
			onkeydown={handleKeydown}
			oninput={adjustHeight}
			placeholder="메시지를 입력하세요..."
			disabled={$isLoading}
			rows="1"
		></textarea>
		<button class="send-button" onclick={handleSubmit} disabled={!message.trim() || $isLoading}>
			{#if $isLoading}
				<div class="loading-spinner"></div>
			{:else}
				<svg
					width="16"
					height="16"
					viewBox="0 0 24 24"
					fill="none"
					xmlns="http://www.w3.org/2000/svg"
				>
					<path
						d="M22 2L11 13"
						stroke="currentColor"
						stroke-width="2"
						stroke-linecap="round"
						stroke-linejoin="round"
					/>
					<path
						d="M22 2L15 22L11 13L2 9L22 2Z"
						stroke="currentColor"
						stroke-width="2"
						stroke-linecap="round"
						stroke-linejoin="round"
					/>
				</svg>
			{/if}
		</button>
	</div>
</div>

<style>
	.input-container {
		padding: 16px;
		/*border-top: 1px solid #4d4d4f;*/
		/*background: #262626;*/
	}

	.input-wrapper {
		max-width: 768px;
		margin: 0 auto;
		position: relative;
		background: hsl(var(--bg-000) / var(--tw-bg-opacity));
		border-radius: 12px;
		border: 1px solid hsl(var(--border-300) / 0.15);
		display: flex;
		align-items: flex-end;
	}

	textarea {
		flex: 1;
		background: transparent;
		border: none;
		outline: none;
		color: #ececf1;
		font-size: 16px;
		line-height: 1.5;
		padding: 12px 16px;
		resize: none;
		font-family: inherit;
		min-height: 24px;
		max-height: 200px;
	}

	textarea::placeholder {
		color: #8e8ea0;
	}

	.send-button {
		background: #19c37d;
		border: none;
		border-radius: 8px;
		width: 32px;
		height: 32px;
		display: flex;
		align-items: center;
		justify-content: center;
		cursor: pointer;
		margin: 8px;
		color: whitesmoke;
		transition: background-color 0.2s;
	}

	.send-button:hover:not(:disabled) {
		background: #16a870;
	}

	.send-button:disabled {
		background: #4d4d4f;
		cursor: not-allowed;
	}

	.loading-spinner {
		width: 16px;
		height: 16px;
		border: 2px solid #ffffff33;
		border-top: 2px solid #ffffff;
		border-radius: 50%;
		animation: spin 1s linear infinite;
	}

	@keyframes spin {
		0% {
			transform: rotate(0deg);
		}
		100% {
			transform: rotate(360deg);
		}
	}
</style>
