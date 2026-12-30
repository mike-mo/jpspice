const previews = new URLSearchParams(location.search).getAll("preview");

if (previews.length === 1 && previews[0] === "spice") {
  // Stop loading this page first, so its analytics never runs for a preview visit.
  window.stop();
  location.replace("preview.html");
}
