
async function buy() {
  const name = document.getElementById("name").value;
  const job = document.getElementById("job").value;
  const skills = document.getElementById("skills").value;

  const pay = await fetch("/pay", { method: "POST" });
  const result = await pay.json();

  if (result.paid) {
    const res = await fetch("/generate", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({ name, job, skills })
    });

    const data = await res.json();
    window.location.href = data.url;
  }
}
