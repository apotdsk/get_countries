import '@/styles/main.scss';
import type { TCountry } from './types';
import {
  changeDropdownIcon,
  open,
  debounce,
  showToast,
  showLoader,
  hideLoader,
  normalizeInput,
  looksLikeCode,
  clearPage,
  renderCountry,
} from './elements';

const themeBtn = document.querySelector<HTMLInputElement>('.darkmode-toggle');
const root = document.documentElement;

const prefersDark = window.matchMedia('(prefers-color-scheme: dark').matches;
const saved = localStorage.getItem('theme');
const isDark = saved ? saved === 'dark' : prefersDark;
const content = document.querySelector<HTMLElement>('#countries');
const sleepTime = 500;
let region: string;
let current: string = '';

const buttons = document.querySelectorAll<HTMLButtonElement>('.region-btn');
const dropdownBtn = document.querySelector<HTMLButtonElement>('.dropdown-btn');
const regionMenu = document.querySelector<HTMLDivElement>('.region-content');

const input = document.querySelector<HTMLFormElement>('#form-input');
const form = document.querySelector<HTMLFormElement>('#search-form');

if (themeBtn) themeBtn.checked = isDark ? true : false;
root.classList.toggle('dark', isDark);

themeBtn?.addEventListener('click', () => {
  const dark = root.classList.toggle('dark');
  localStorage.setItem('theme', dark ? 'dark' : 'light');
});

dropdownBtn?.addEventListener('click', (e) => {
  e.stopPropagation();
  if (regionMenu) open(!regionMenu?.classList.contains('open'));
  changeDropdownIcon();
});

async function loadPage(reg?: string) {
  clearPage();
  showLoader();

  try {
    const urlAllCoutries =
      'https://restcountries.com/v3.1/all?fields=name,flags,region,capital,population';
    const countriesRes = await fetch(urlAllCoutries);
    // console.log(allCountries);
    if (!countriesRes.ok) {
      clearPage();
      showToast('Loading failed');
      throw new Error(`HTTP ${countriesRes.status}`);
    }

    const countriesData = await countriesRes.json();
    // console.log(countriesData.length);
    let randomCountries: TCountry[] = [];
    let numbers = new Set<number>();
    const count = 8;

    while (randomCountries.length < count) {
      const n = Math.floor(Math.random() * countriesData.length);
      if (!numbers.has(n)) {
        if (reg) {
          if (countriesData[n].region.toLowerCase() !== reg) {
            continue;
          } else {
            randomCountries.push(countriesData[n]);
          }
        } else {
          randomCountries.push(countriesData[n]);
        }
        numbers.add(n);
      }
    }
    if (content) {
      setTimeout(() => {
        content.innerHTML = randomCountries.map(renderCountry).join('');
      }, sleepTime);
    }

    // console.log(randomCountries);
  } catch (err) {
    console.log(err);
  } finally {
    // sleep(50000);
    setTimeout(() => {
      hideLoader();
    }, sleepTime);
  }
}

buttons.forEach((btn) => {
  btn.addEventListener('click', () => {
    if (btn.dataset['region'] === undefined) return;
    region = btn.dataset['region'];
    if (region === current) {
      btn.classList.remove('selected');
    } else {
      buttons.forEach((b) => b.classList.remove('selected'));
      btn.classList.add('selected');
      current = region;
      // console.log(region);
      loadPage(region);
    }

    open(false);
    changeDropdownIcon();
  });
});

// const submitBtn = document.querySelector<HTMLButtonElement>('#search-submit');

async function getCountry(country: string) {
  showLoader();
  const urls = looksLikeCode(country)
    ? [
        `https://restcountries.com/v3.1/alpha?codes=${country}`, // exact code
        `https://restcountries.com/v3.1/name/${country}?fullText=true`, // exact name
        `https://restcountries.com/v3.1/name/${country}`, // fuzzy
      ]
    : [
        `https://restcountries.com/v3.1/name/${country}?fullText=true`,
        `https://restcountries.com/v3.1/name/${country}`,
        `https://restcountries.com/v3.1/alpha?codes=${country}`,
      ];

  for (const url of urls) {
    try {
      const res = await fetch(url);
      if (!res.ok) continue;
      const data = await res.json();
      const first = Array.isArray(data) ? data[0] : data;
      if (first) {
        // setTimeout(() => {
        hideLoader();
        return first;
        // }, sleepTime);
      }
    } catch {}
  }

  setTimeout(() => {}, sleepTime);
  hideLoader();
  return undefined;
}

function handleInput(s: string) {
  if (!s) return;
  clearPage();

  if (/[^a-zA-Z\s]/.test(s)) {
    showToast('Input has invalid characters or numbers');
    return;
  }
  const country = normalizeInput(s);
  getCountry(country).then((data) => {
    if (!data) {
      console.log('not found');
      // alert('no data');
      // loadPage();
      return;
    }
    buttons.forEach((btn) => {
      btn.classList.remove('selected');
    });

    if (content) content.innerHTML = renderCountry(data);
  });
}

form?.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!input) return;
  const inputContents = input['value'];
  input['value'] = '';
  handleInput(inputContents);
});

const debounceSearch = debounce(handleInput);

input?.addEventListener('input', (e) => {
  debounceSearch((e.target as HTMLInputElement).value);
});

loadPage();
//button selectede tag
