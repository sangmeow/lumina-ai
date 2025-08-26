<script lang="ts">
	import { sessions, currentSession, createNewSession } from '$lib/stores/chat';
	import type { ChatSession } from '$lib/types/chat';

	function selectSession(session: ChatSession) {
		currentSession.set(session);
	}

	function handleNewChat() {
		createNewSession();
	}
</script>

<div class="sidebar">
	<button class="new-chat-btn" on:click={handleNewChat}>
		<svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
			<path d="M12 4V20M4 12H20" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
		</svg>
		새로운 대화
	</button>

	<div class="sessions">
		{#each $sessions as session (session.id)}
			<button
				class="session-item"
				class:active={$currentSession?.id === session.id}
				on:click={() => selectSession(session)}
			>
				<svg
					width="16"
					height="16"
					viewBox="0 0 24 24"
					fill="none"
					xmlns="http://www.w3.org/2000/svg"
				>
					<path
						d="M21 15C21 15.5304 20.7893 16.0391 20.4142 16.4142C20.0391 16.7893 19.5304 17 19 17H7L3 21V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H19C19.5304 3 20.0391 3.21071 20.4142 3.58579C20.7893 3.96086 21 4.46957 21 5V15Z"
						stroke="currentColor"
						stroke-width="1.5"
					/>
				</svg>
				<span class="session-title">{session.title}</span>
			</button>
		{/each}
	</div>
</div>

<style>
	.sidebar {
		width: 260px;
		background: hsl(var(--bg-200) / var(--tw-bg-opacity));
		border-right: 1px solid hsl(var(--border-300) / 0.15);
		/*background: #1f1e1d;*/
		/*border-right: 1px solid #4d4d4f;*/
		display: flex;
		flex-direction: column;
		padding: 8px;
	}

	.new-chat-btn {
		display: flex;
		align-items: center;
		gap: 12px;
		padding: 12px;
		border: 1px solid hsl(var(--border-300) / 0.15);
		border-radius: 6px;
		background: transparent;
		color: #ececf1;
		cursor: pointer;
		font-size: 14px;
		margin-bottom: 8px;
		transition: background-color 0.2s;
	}

	.new-chat-btn:hover {
		background: #40414f;
	}

	.sessions {
		flex: 1;
		overflow-y: auto;
	}

	.session-item {
		display: flex;
		align-items: center;
		gap: 12px;
		width: 100%;
		padding: 12px;
		border: none;
		background: transparent;
		cursor: pointer;
		font-size: 14px;
		border-radius: 6px;
		margin-bottom: 2px;
		transition: background-color 0.2s;
		text-align: left;
	}

	.session-item:hover {
		background: #40414f;
	}

	.session-item.active {
		background: #40414f;
	}

	.session-title {
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}
</style>
