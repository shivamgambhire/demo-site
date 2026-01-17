// Basic form
document.getElementById('submitBtn').onclick = () => {
  document.getElementById('result').innerText = 'Form submitted';
};

// Dynamic load
document.getElementById('loadBtn').onclick = () => {
  setTimeout(() => {
    document.getElementById('dynamicText').style.display = 'block';
  }, 3000);
};

// Hidden → visible
document.getElementById('showHiddenBtn').onclick = () => {
  document.getElementById('hiddenText').hidden = false;
};

// Modal
document.getElementById('openModal').onclick = () => {
  document.getElementById('modal').style.display = 'block';
};
document.getElementById('closeModal').onclick = () => {
  document.getElementById('modal').style.display = 'none';
};

// Dynamic table
let count = 1;
document.getElementById('addRow').onclick = () => {
  const row = `<tr><td>${count}</td><td>User-${Math.random().toFixed(3)}</td></tr>`;
  document.getElementById('tableBody').insertAdjacentHTML('beforeend', row);
  count++;
};

// Toast
document.getElementById('toastBtn').onclick = () => {
  const toast = document.getElementById('toast');
  toast.textContent = 'Saved successfully!';
  toast.style.visibility = 'visible';
  setTimeout(() => toast.style.visibility = 'hidden', 2000);
};

// Shadow DOM Component
class ShadowBox extends HTMLElement {
  constructor() {
    super();
    const shadow = this.attachShadow({ mode: 'open' });

    const btn = document.createElement('button');
    btn.textContent = 'Shadow Button';

    const p = document.createElement('p');
    p.textContent = 'Shadow Text';

    btn.onclick = () => p.textContent = 'Clicked inside Shadow DOM';

    shadow.appendChild(btn);
    shadow.appendChild(p);
  }
}
customElements.define('shadow-box', ShadowBox);
