const form = document.getElementById('bmiForm');
const heightInput = document.getElementById('height');
const weightInput = document.getElementById('weight');
const resultDiv = document.getElementById('result');
const bmiNumber = document.getElementById('bmiNumber');
const bmiCategory = document.getElementById('bmiCategory');
const bmiIndicator = document.getElementById('bmiIndicator');

function calculateBMI(height, weight) {
  const heightM = height / 100;
  return weight / (heightM * heightM);
}

function getCategory(bmi) {
  if (bmi < 18.5) return { label: 'Underweight', color: '#f59e0b' };
  if (bmi < 25) return { label: 'Normal weight', color: '#22c55e' };
  if (bmi < 30) return { label: 'Overweight', color: '#f97316' };
  return { label: 'Obese', color: '#ef4444' };
}

function getBarPercent(bmi) {
  if (bmi >= 40) return 100;
  return (bmi / 40) * 100;
}

function updateResult(bmi) {
  const info = getCategory(bmi);
  bmiNumber.textContent = bmi.toFixed(1);
  bmiNumber.style.color = info.color;
  bmiCategory.textContent = info.label;
  bmiCategory.style.color = info.color;

  const percent = getBarPercent(bmi);
  bmiIndicator.style.width = percent + '%';
  bmiIndicator.style.background = info.color;

  resultDiv.classList.remove('hidden');
}

form.addEventListener('submit', function (e) {
  e.preventDefault();

  const height = parseFloat(heightInput.value);
  const weight = parseFloat(weightInput.value);

  if (!height || !weight || height <= 0 || weight <= 0) {
    return;
  }

  const bmi = calculateBMI(height, weight);
  updateResult(bmi);

  try {
    localStorage.setItem('lastBMI', JSON.stringify({ height, weight, bmi: bmi.toFixed(1) }));
  } catch (_) {}
});

try {
  const saved = localStorage.getItem('lastBMI');
  if (saved) {
    const data = JSON.parse(saved);
    heightInput.value = data.height || '';
    weightInput.value = data.weight || '';
  }
} catch (_) {}
