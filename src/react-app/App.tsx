import "./App.css";

function App() {

	const goInventory = () => {
		window.location.href = "https://kapayainventorysystem.vercel.app";
	};

	const goKapaya = () => {
		window.location.href = "https://kapayainvestment.vercel.app";
	};

	return (
		<div className="container">
			<h1>Kapaya Systems</h1>

			<div className="button-group">
				<button className="main-button" onClick={goInventory}>
					INVENTORY TRACKING
				</button>

				<button className="main-button" onClick={goKapaya}>
					KAPAYA INVESTMENT
				</button>
			</div>

			<p className="subtext">
				Select the system you want to open
			</p>
		</div>
	);
}

export default App;
