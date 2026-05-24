const otpBtn = document.getElementById("otp-btn");
const verifyBtn = document.getElementById("verify-btn");
const submitVoteBtn = document.getElementById("submit-vote");

const otpSection = document.getElementById("otp-section");
const candidateSection = document.getElementById("candidate-section");

const statusDiv = document.getElementById("status");

let selectedCandidate = null;

otpBtn.addEventListener("click", async () => {

  const aadhaar = document.getElementById("aadhaar").value;

  const response = await fetch(
    "https://api.example.com/request-otp",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ aadhaar })
    }
  );

  const data = await response.json();

  statusDiv.innerText = data.message;

  otpSection.classList.remove("hidden");
});

verifyBtn.addEventListener("click", async () => {

  const otp = document.getElementById("otp").value;

  const response = await fetch(
    "https://api.example.com/verify-otp",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ otp })
    }
  );

  const data = await response.json();

  if (data.success) {
    candidateSection.classList.remove("hidden");

    loadCandidates();
  }
});

async function loadCandidates() {

  const response = await fetch("/static/candidates.json");

  const candidates = await response.json();

  const list = document.getElementById("candidate-list");

  list.innerHTML = "";

  candidates.forEach(candidate => {

    const btn = document.createElement("button");

    btn.innerText = candidate.name;

    btn.onclick = () => {
      selectedCandidate = candidate.id;
    };

    list.appendChild(btn);
  });
}

submitVoteBtn.addEventListener("click", async () => {

  const response = await fetch(
    "https://api.example.com/submit-vote",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        candidate_id: selectedCandidate
      })
    }
  );

  const data = await response.json();

  statusDiv.innerText = data.message;
});