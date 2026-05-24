const checkBtn = document.getElementById("check-status");

checkBtn.addEventListener("click", async () => {

  const trackingId =
    document.getElementById("tracking-id").value;

  const response = await fetch(
    "https://api.example.com/status",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        tracking_id: trackingId
      })
    }
  );

  const data = await response.json();

  document.getElementById("result").innerText =
    JSON.stringify(data, null, 2);
});