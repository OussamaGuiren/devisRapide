const form = document.getElementById("devis-form");
const typeSelect = document.getElementById("type");
const optionsContainer = document.getElementById("options-supplementaires");

typeSelect.addEventListener("change", () => {
  const selected = typeSelect.value;
  optionsContainer.innerHTML = "";

  if (selected === "plomberie") {
    optionsContainer.innerHTML = `
      <div class="form-group">
        <label for="intervention">Type d’intervention</label>
        <select id="intervention" name="intervention">
          <option value="fuite">Fuite</option>
          <option value="debouchage">Débouchage</option>
          <option value="installation">Installation sanitaire</option>
        </select>
      </div>`;
  } else if (selected === "jardinage") {
    optionsContainer.innerHTML = `
      <div class="form-group">
        <label for="surface">Surface du jardin (m²)</label>
        <input type="number" id="surface" name="surface" min="1" />
      </div>`;
  } else if (selected === "peinture") {
    optionsContainer.innerHTML = `
      <div class="form-group">
        <label for="pieces">Nombre de pièces à peindre</label>
        <input type="number" id="pieces" name="pieces" min="1" />
      </div>`;
  }
});

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const formData = new FormData(form);
  const data = Object.fromEntries(formData.entries());

  const webhookURL = "https://primary-production-ebd0.up.railway.app/webhook-test/d0937d14-52b9-42dc-99ce-5b9276c5123e"; 

  try {
    const response = await fetch(webhookURL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });

    if (response.ok) {
      document.getElementById("resultat").textContent = "✅ Demande envoyée !";
      form.reset();
      optionsContainer.innerHTML = "";
    } else {
      throw new Error("Erreur lors de l'envoi");
    }
  } catch (err) {
    document.getElementById("resultat").textContent = "❌ Une erreur est survenue.";
    console.error(err);
  }
});
