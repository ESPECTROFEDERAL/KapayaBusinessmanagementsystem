// src/App.tsx

import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import cloudflareLogo from "./assets/Cloudflare_Logo.svg";
import honoLogo from "./assets/hono.svg";
import "./App.css";

function App() {

	const goInventory = () => {
		window.location.href = "https://kapayainventorysystem.vercel.app";
	};

	const goKapaya = () => {
		window.location.href = "https://kapayainvestment.vercel.app";
	};

	return (
		<>
			<div>
				<a href="https://vite.dev" target="_blank">
					<img src={viteLogo} className="logo" alt="Vite logo" />
				</a>

				<a href="https://react.dev" target="_blank">
					<img src={reactLogo} className="logo react" alt="React logo" />
				</a>

				<a href="https://hono.dev/" target="_blank">
					<img src={honoLogo} className="logo cloudflare" alt="Hono logo" />
				</a>

				<a href="https://workers.cloudflare.com/" target="_blank">
					<img
						src={cloudflareLogo}
						className="logo cloudflare"
						alt="Cloudflare logo"
					/>
				</a>
			</div>

			<h1>Choose a System</h1>

			<div className="card">
				<button onClick={goInventory}>
					INVENTORY TRACKING
				</button>
			</div>

			<div className="card">
				<button onClick={goKapaya}>
					KAPAYA INVESTMENT
				</button>
			</div>

			<p className="read-the-docs">
				Select the system you want to open
			</p>
		</>
	);
}

export default App;
