const shareButton = document.getElementById("shareButton");
const downloadButton = document.getElementById("downloadButton");
const status = document.getElementById("status");

const vcfUrl = new URL("david-perez-fernandez.vcf", window.location.href).href;

async function getVCardFile() {
  const response = await fetch(vcfUrl, { cache: "no-store" });
  if (!response.ok) {
    throw new Error("No se ha podido abrir la tarjeta de contacto.");
  }

  const blob = await response.blob();
  return new File(
    [blob],
    "David-Perez-Fernandez.vcf",
    { type: "text/vcard" }
  );
}

shareButton.addEventListener("click", async () => {
  status.textContent = "";

  try {
    const file = await getVCardFile();

    if (
      navigator.share &&
      navigator.canShare &&
      navigator.canShare({ files: [file] })
    ) {
      await navigator.share({
        title: "Contacto de David Pérez Fernández",
        text: "Tarjeta de contacto de David Pérez Fernández",
        files: [file]
      });
      return;
    }

    if (navigator.share) {
      await navigator.share({
        title: "Contacto de David Pérez Fernández",
        text: "Abre la tarjeta y guarda el contacto.",
        url: vcfUrl
      });
      return;
    }

    window.location.href = vcfUrl;
  } catch (error) {
    if (error && error.name === "AbortError") return;

    downloadButton.style.display = "block";
    status.textContent = "Pulsa «Guardar contacto» para abrir la ficha.";
  }
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("service-worker.js").catch(() => {});
  });
}
