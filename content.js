function init() {
	while (MapLayout_Rightbar.children.length > 1) MapLayout_Rightbar.removeChild(MapLayout_Rightbar.children[1]); // remove previous changes (if any)
	MapLayout_Rightbar.style.backgroundColor = "#00000000";

	const rightbar = MapLayout_Rightbar.children[0];
	rightbar.style.backgroundColor = "#3b4354";

	const styler = document.createElement("style");
	styler.innerHTML = `.MapRightbar {
	transition: margin-top .3s ease;
}
.Rightbar_Switch {
	background-color: #eee;
	width: 40px;
	height: 24px;
	margin: 10px 10px 0 270px;
} 
.Rightbar_Switch:hover {
	background-color:#d2d3d3;
}`;
	MapLayout_Rightbar.appendChild(styler);

	const switcher = document.createElementNS("http://www.w3.org/2000/svg", "svg");
	switcher.classList.add("Rightbar_Switch");
	switcher.setAttribute("viewBox", "0 0 24 24");

	const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
	switcher.appendChild(path);
	MapLayout_Rightbar.appendChild(switcher);

	switcher.onclick = () => {
		if (!rightbar.style.marginTop.endsWith("px")) {
			// hide
			rightbar.style.marginTop = `-${rightbar.clientHeight}px`;
			path.setAttribute("d", "M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6z");
		}
		else {
			// show
			rightbar.style.marginTop = "";
			path.setAttribute("d", "M7.41 15.41 12 10.83l4.59 4.58L18 14l-6-6-6 6z");
		}
	};
	switcher.onclick();
	console.log(`[Genshin Appsample Rightbar Hider] Successfully loaded (hidden by default)`);
};

let MapLayout_Rightbar;
const interval = setInterval(() => {
	MapLayout_Rightbar = document.querySelector(".MapLayout_Rightbar");
	if (!MapLayout_Rightbar) return;
	init();
	clearInterval(interval);
}, 250);