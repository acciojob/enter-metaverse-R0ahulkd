//your JS code here. If required.
function updated() {
const status = document.getElementById("status");
const heading = document.createElement("h1");
	heading.textContent = "Entered Metaverse";
	heading.id = "status";
	status.replaceWith(heading);
}