<script lang="ts">
	import '../app.css';
</script>

<div class="app">
	<slot />
</div>

<style>
	:root {
		--bg-000: 60 2.1% 18.4%;
		--bg-100: 60 2.7% 14.5%;
		--bg-200: 30 3.3% 11.8%;
		--bg-300: 60 2.6% 7.6%;
		--bg-400: 0 0% 0%;
		--bg-500: 0 0% 0%;
		--tw-bg-opacity: 1;
		--text-000: 48 33.3% 97.1%;
		--text-100: 48 33.3% 97.1%;
		--text-200: 50 9% 73.7%;
		--text-300: 50 9% 73.7%;
		--text-400: 48 4.8% 59.2%;
		--text-500: 48 4.8% 59.2%;
		--tw-text-opacity: 1;
		--border-100: 51 16.5% 84.5%;
		--border-200: 51 16.5% 84.5%;
		--border-300: 51 16.5% 84.5%;
		--border-400: 51 16.5% 84.5%;
	}

	:global(body) {
		margin: 0;
		padding: 0;
		font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
		background: hsl(var(--bg-100) / var(--tw-bg-opacity));
		color: hsl(var(--text-300) / var(--tw-text-opacity));
		/*background: #262626;*/
		/*color: #ececf1;*/
	}

	:global(*) {
		box-sizing: border-box;
		color: hsl(var(--text-300) / var(--tw-text-opacity));
	}

	.app {
		height: 100vh;
		display: flex;
	}
</style>
