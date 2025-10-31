import type { TCountry } from './types';

const dropdownBtn = document.querySelector<HTMLButtonElement>('.dropdown-btn');
const regionMenu = document.querySelector<HTMLDivElement>('.region-content');

export function open(f: boolean) {
  regionMenu?.classList.toggle('open', f);
}

export function changeDropdownIcon() {
  if (dropdownBtn) {
    const next = dropdownBtn.dataset['state'] === 'a' ? 'b' : 'a';
    dropdownBtn.dataset['state'] = next;
  }
}

export function showToast(message: string) {
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  document.body.append(toast);

  setTimeout(() => {
    toast.remove();
  }, 1500);
}

export function debounce(fn: (...args: any[]) => void, delay = 500) {
  let timeout: number;

  return (...args: any[]) => {
    clearTimeout(timeout);
    timeout = window.setTimeout(() => fn(...args), delay);
  };
}

export function showLoader() {
  document.querySelector<HTMLDivElement>('.loader')?.removeAttribute('hidden');
}

export function hideLoader() {
  document.querySelector<HTMLDivElement>('.loader')?.setAttribute('hidden', '');
}

export function normalizeInput(input: string): string {
  return input.trim().toLowerCase();
}

export function looksLikeCode(q: string) {
  return /^[A-Za-z]{2,3}$/.test(q);
}

const content = document.querySelector<HTMLElement>('#countries');
export function clearPage() {
  if (content) content.textContent = '';
}

export function renderCountry(country: TCountry) {
  return `
  <div class="country">
    <div class="country-img-block">
      <img src="${country.flags.svg}" alt="${country.flags.alt}" class="country-img" />
    </div>
    <div class="country-info">
      <div class="info-block">
        <h3 class="country-title">${country.name.common}</h3>
      </div>
      <div class="info-block">
        <span class="country-property">Population:</span>
        <p class="country-population">${country.population.toLocaleString('en')}</p>
      </div>
      <div class="info-block">
        <span class="country-property">Region:</span>
        <p class="country-region">${country.region}</p>
      </div>
      <div class="info-block">
        <span class="country-property">Capital:</span>
        <p class="country-capital">${country.capital[0]}</p>
      </div>
    </div>
  </div>
  `;
}
