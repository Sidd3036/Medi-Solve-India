/*
 * Script for the enhanced diagnosis page.
 * Guides the user through a two‑step process: selecting a medical concern
 * and answering a set of tailored yes/no questions. Based on the responses,
 * the script suggests a potential issue and directs the user to find
 * specialists on the doctors page. This is not a substitute for
 * professional medical advice.
 */
document.addEventListener('DOMContentLoaded', () => {
  const concernForm = document.getElementById('concernForm');
  const concernSelect = document.getElementById('concernSelect');
  const concernStep = document.getElementById('concernStep');
  const questionStep = document.getElementById('questionStep');
  const questionForm = document.getElementById('questionForm');
  const resultDiv = document.getElementById('diagnosisResult');

  // Define sets of questions for each medical concern
  const questionsByConcern = {
    general: [
      { text: 'Do you have a fever?', key: 'fever' },
      { text: 'Do you experience frequent headaches?', key: 'headache' },
      { text: 'Are you feeling fatigued or tired?', key: 'fatigue' },
      { text: 'Do you have body aches?', key: 'bodyAches' },
      { text: 'Have you lost your appetite?', key: 'lossAppetite' }
    ],
    cardiac: [
      { text: 'Are you experiencing chest pain or discomfort?', key: 'chestPain' },
      { text: 'Do you feel shortness of breath?', key: 'shortnessBreath' },
      { text: 'Have you noticed rapid or irregular heartbeat?', key: 'heartRate' },
      { text: 'Do you feel dizziness or light‑headedness?', key: 'dizziness' },
      { text: 'Do your legs or ankles swell often?', key: 'swelling' }
    ],
    dermatology: [
      { text: 'Do you have any skin rashes?', key: 'rash' },
      { text: 'Are you experiencing persistent itching?', key: 'itching' },
      { text: 'Do you have areas of redness or inflammation?', key: 'redness' },
      { text: 'Is your skin unusually dry or flaky?', key: 'drySkin' },
      { text: 'Have you noticed any swelling or bumps?', key: 'bumps' }
    ],
    respiratory: [
      { text: 'Do you have a persistent cough?', key: 'cough' },
      { text: 'Are you experiencing breathing difficulties?', key: 'breathingDifficulty' },
      { text: 'Do you wheeze or hear whistling sounds when breathing?', key: 'wheezing' },
      { text: 'Do you have chest tightness?', key: 'chestTightness' },
      { text: 'Have you had a fever recently?', key: 'fever' }
    ]
  };

  // Handle the first step: selecting a concern
  concernForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const concern = concernSelect.value;
    if (!concern || !questionsByConcern[concern]) return;
    // Build the questions dynamically
    buildQuestionsForm(concern);
    // Store selected concern on the form dataset
    questionForm.dataset.concern = concern;
    // Move to the questions step
    concernStep.style.display = 'none';
    questionStep.style.display = 'block';
    resultDiv.style.display = 'none';
    // Ensure the form is scrolled into view
    questionStep.scrollIntoView({ behavior: 'smooth' });
  });

  // Build the yes/no questions inside questionForm based on the selected concern
  function buildQuestionsForm(concern) {
    const questions = questionsByConcern[concern] || [];
    questionForm.innerHTML = '';
    questions.forEach((q, idx) => {
      const div = document.createElement('div');
      div.className = 'form-group';
      div.style.marginTop = idx === 0 ? '0' : '1rem';
      div.innerHTML = `
        <p>${idx + 1}. ${q.text}</p>
        <label><input type="radio" name="q${idx + 1}" value="yes" required> Yes</label>
        <label style="margin-left:1rem;"><input type="radio" name="q${idx + 1}" value="no" required> No</label>
      `;
      questionForm.appendChild(div);
    });
    // Append the submit button
    const btn = document.createElement('button');
    btn.type = 'submit';
    btn.className = 'btn';
    btn.textContent = 'Get Suggestion';
    btn.style.marginTop = '1.5rem';
    btn.style.backgroundColor = '#0b3d91';
    btn.style.color = '#fff';
    btn.style.padding = '0.75rem 1.5rem';
    btn.style.border = 'none';
    btn.style.borderRadius = '4px';
    btn.style.fontSize = '1rem';
    btn.style.cursor = 'pointer';
    questionForm.appendChild(btn);
  }

  // Handle the second step: evaluating responses and showing a suggestion
  questionForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const concern = questionForm.dataset.concern || 'general';
    const formData = new FormData(questionForm);
    // Collect yes/no values into an object keyed by question index
    const answers = {};
    for (const [name, value] of formData.entries()) {
      answers[name] = value;
    }
    // Determine suggestion based on concern and answers
    let specialization = 'General Physician';
    let suggestionText = 'We are unable to determine a specific issue from your responses.';
    if (concern === 'cardiac') {
      if (answers.q1 === 'yes' || answers.q2 === 'yes' || answers.q3 === 'yes') {
        specialization = 'Cardiologist';
        suggestionText = 'Your symptoms may indicate a heart‑related issue.';
      }
    } else if (concern === 'dermatology') {
      if (answers.q1 === 'yes' || answers.q2 === 'yes' || answers.q3 === 'yes') {
        specialization = 'Dermatologist';
        suggestionText = 'Your symptoms may indicate a dermatological condition.';
      }
    } else if (concern === 'respiratory') {
      if (answers.q1 === 'yes' || answers.q2 === 'yes' || answers.q3 === 'yes') {
        specialization = 'Pulmonologist';
        suggestionText = 'Your symptoms may indicate a respiratory issue.';
      }
    } else if (concern === 'general') {
      // For general, check if multiple common symptoms are present
      const generalYesCount = ['q1', 'q2', 'q3', 'q4', 'q5'].filter((key) => answers[key] === 'yes').length;
      if (generalYesCount >= 2) {
        specialization = 'General Physician';
        suggestionText = 'You may be experiencing a viral infection or general illness.';
      }
    }
    const searchParam = encodeURIComponent(specialization);
    resultDiv.innerHTML = `
      <h2 style="color:#0b3d91; margin-bottom:0.5rem;">Suggestion</h2>
      <p style="font-size:1rem; color:#555; margin-bottom:1rem;">${suggestionText} This is not a medical diagnosis. Please consult a professional doctor.</p>
      <a href="doctors.html?search=${searchParam}" class="btn" style="background-color:#0b3d91; color:#fff; padding:0.75rem 1.5rem; border-radius:4px; text-decoration:none;">Find ${specialization}s</a>
    `;
    resultDiv.style.display = 'block';
    // Hide the questions form to avoid confusion
    questionStep.style.display = 'none';
    // Scroll to result
    resultDiv.scrollIntoView({ behavior: 'smooth' });
  });
});