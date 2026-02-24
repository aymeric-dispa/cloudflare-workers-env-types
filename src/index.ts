export interface Env {
	APP_NAME: string;
	API_URL: string;
	MAX_RETRIES: number;
	ENABLE_FEATURE: boolean;
	TIMEOUT_MS: number;
	ALLOWED_ORIGINS: any;
	CONFIG: any;
}

export default {
	async fetch(request: Request, env: Env): Promise<Response> {
		const html = `
<!DOCTYPE html>
<html lang="en">
<head>
	<meta charset="UTF-8">
	<meta name="viewport" content="width=device-width, initial-scale=1.0">
	<title>Environment Variable Types Demo</title>
	<style>
		* {
			margin: 0;
			padding: 0;
			box-sizing: border-box;
		}
		body {
			font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
			background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
			min-height: 100vh;
			padding: 2rem;
			display: flex;
			align-items: center;
			justify-content: center;
		}
		.container {
			max-width: 900px;
			width: 100%;
			background: white;
			border-radius: 20px;
			box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
			overflow: hidden;
		}
		.header {
			background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
			color: white;
			padding: 2rem;
			text-align: center;
		}
		.header h1 {
			font-size: 2rem;
			margin-bottom: 0.5rem;
		}
		.header p {
			opacity: 0.9;
			font-size: 1rem;
		}
		.content {
			padding: 2rem;
		}
		.var-card {
			background: #f8f9fa;
			border-radius: 12px;
			padding: 1.5rem;
			margin-bottom: 1.5rem;
			border-left: 4px solid #667eea;
			transition: transform 0.2s, box-shadow 0.2s;
		}
		.var-card:hover {
			transform: translateY(-2px);
			box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
		}
		.var-card:last-child {
			margin-bottom: 0;
		}
		.var-header {
			display: flex;
			justify-content: space-between;
			align-items: center;
			margin-bottom: 1rem;
		}
		.var-name {
			font-size: 1.1rem;
			font-weight: 600;
			color: #2d3748;
		}
		.var-type {
			background: #667eea;
			color: white;
			padding: 0.25rem 0.75rem;
			border-radius: 20px;
			font-size: 0.85rem;
			font-weight: 500;
		}
		.var-value {
			font-family: 'Courier New', monospace;
			background: white;
			padding: 1rem;
			border-radius: 8px;
			border: 1px solid #e2e8f0;
			margin-bottom: 0.75rem;
			font-size: 0.95rem;
			color: #2d3748;
			word-break: break-all;
		}
		.var-info {
			display: flex;
			gap: 1rem;
			font-size: 0.9rem;
			color: #718096;
		}
		.info-item {
			display: flex;
			align-items: center;
			gap: 0.5rem;
		}
		.info-label {
			font-weight: 600;
		}
		.badge {
			display: inline-block;
			padding: 0.25rem 0.5rem;
			border-radius: 4px;
			font-size: 0.85rem;
			font-weight: 500;
		}
		.badge-string { background: #e6f7ff; color: #0066cc; }
		.badge-number { background: #fff3e6; color: #cc6600; }
		.badge-boolean { background: #e6ffe6; color: #00cc00; }
		.badge-object { background: #ffe6f0; color: #cc0066; }
		.note {
			background: #fff9e6;
			border-left: 4px solid #ffc107;
			padding: 1rem;
			border-radius: 8px;
			margin-top: 1.5rem;
			font-size: 0.9rem;
			color: #856404;
		}
		.note strong {
			display: block;
			margin-bottom: 0.5rem;
		}
	</style>
</head>
<body>
	<div class="container">
		<div class="header">
			<h1>🔧 Environment Variable Types</h1>
			<p>Demonstrating how Wrangler handles different data types</p>
		</div>
		<div class="content">
			<div class="var-card">
				<div class="var-header">
					<div class="var-name">APP_NAME</div>
					<div class="var-type">String</div>
				</div>
				<div class="var-value">${env.APP_NAME}</div>
				<div class="var-info">
					<div class="info-item">
						<span class="info-label">JS Type:</span>
						<span class="badge badge-string">${typeof env.APP_NAME}</span>
					</div>
					<div class="info-item">
						<span class="info-label">TOML:</span>
						<code>APP_NAME = "..."</code>
					</div>
				</div>
			</div>

			<div class="var-card">
				<div class="var-header">
					<div class="var-name">API_URL</div>
					<div class="var-type">String</div>
				</div>
				<div class="var-value">${env.API_URL}</div>
				<div class="var-info">
					<div class="info-item">
						<span class="info-label">JS Type:</span>
						<span class="badge badge-string">${typeof env.API_URL}</span>
					</div>
					<div class="info-item">
						<span class="info-label">TOML:</span>
						<code>API_URL = "..."</code>
					</div>
				</div>
			</div>

			<div class="var-card">
				<div class="var-header">
					<div class="var-name">MAX_RETRIES</div>
					<div class="var-type">Number</div>
				</div>
				<div class="var-value">${env.MAX_RETRIES}</div>
				<div class="var-info">
					<div class="info-item">
						<span class="info-label">JS Type:</span>
						<span class="badge badge-number">${typeof env.MAX_RETRIES}</span>
					</div>
					<div class="info-item">
						<span class="info-label">TOML:</span>
						<code>MAX_RETRIES = 3</code>
					</div>
				</div>
			</div>

			<div class="var-card">
				<div class="var-header">
					<div class="var-name">ENABLE_FEATURE</div>
					<div class="var-type">Boolean</div>
				</div>
				<div class="var-value">${env.ENABLE_FEATURE}</div>
				<div class="var-info">
					<div class="info-item">
						<span class="info-label">JS Type:</span>
						<span class="badge badge-boolean">${typeof env.ENABLE_FEATURE}</span>
					</div>
					<div class="info-item">
						<span class="info-label">TOML:</span>
						<code>ENABLE_FEATURE = true</code>
					</div>
				</div>
			</div>

			<div class="var-card">
				<div class="var-header">
					<div class="var-name">TIMEOUT_MS</div>
					<div class="var-type">Number</div>
				</div>
				<div class="var-value">${env.TIMEOUT_MS}</div>
				<div class="var-info">
					<div class="info-item">
						<span class="info-label">JS Type:</span>
						<span class="badge badge-number">${typeof env.TIMEOUT_MS}</span>
					</div>
					<div class="info-item">
						<span class="info-label">TOML:</span>
						<code>TIMEOUT_MS = 5000</code>
					</div>
				</div>
			</div>

			<div class="var-card">
				<div class="var-header">
					<div class="var-name">ALLOWED_ORIGINS</div>
					<div class="var-type">Array</div>
				</div>
				<div class="var-value">${env.ALLOWED_ORIGINS}</div>
				<div class="var-info">
					<div class="info-item">
						<span class="info-label">JS Type:</span>
						<span class="badge badge-string">${typeof env.ALLOWED_ORIGINS}</span>
					</div>
					<div class="info-item">
						<span class="info-label">Array.isArray():</span>
						<span class="badge badge-boolean">${Array.isArray(env.ALLOWED_ORIGINS)}</span>
					</div>
					<div class="info-item">
						<span class="info-label">TOML:</span>
						<code>ALLOWED_ORIGINS = ["..."]</code>
					</div>
				</div>
			</div>

			<div class="var-card">
				<div class="var-header">
					<div class="var-name">CONFIG</div>
					<div class="var-type">Object</div>
				</div>
				<div class="var-value">
					<pre style="margin: 0; white-space: pre-wrap;">${JSON.stringify(env.CONFIG, null, 2)}</pre>
				</div>
				<div class="var-info">
					<div class="info-item">
						<span class="info-label">JS Type:</span>
						<span class="badge badge-${typeof env.CONFIG === 'object' ? 'object' : 'string'}">${typeof env.CONFIG}</span>
					</div>
					<div class="info-item">
						<span class="info-label">TOML:</span>
						<code>CONFIG = {"..."}</code>
					</div>
				</div>
			</div>
		</div>
	</div>
</body>
</html>
		`;

		return new Response(html, {
			headers: {
				'Content-Type': 'text/html;charset=UTF-8',
			},
		});
	},
};
