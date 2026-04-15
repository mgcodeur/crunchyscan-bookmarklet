javascript:(async () => {
  const imgs = document.querySelectorAll("#imageContainer img");
  if (!imgs.length) return;

  for (let i = 0; i < imgs.length; i++) {

    const img = imgs[i];

    try {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");

      const w = img.naturalWidth || img.width || img.clientWidth;
      const h = img.naturalHeight || img.height || img.clientHeight;

      if (!w || !h) continue;

      canvas.width = w;
      canvas.height = h;

      ctx.drawImage(img, 0, 0, w, h);

      const base64 = canvas.toDataURL("image/png");

      const link = document.createElement("a");
      link.href = base64;
      link.download = `image_${i + 1}.png`;

      document.body.appendChild(link);
      link.click();
      link.remove();

      await new Promise(resolve => setTimeout(resolve, 250));

    } catch (e) {
      console.error(`Erreur image ${i + 1}`, e);
    }

  }

})();