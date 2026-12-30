# OpenSTEM

**OpenSTEM** is a small, open-source STEM learning website prototype. It introduces physics, mathematics, engineering and computing, and includes an interactive constant-acceleration model.

## Features

- Responsive landing page for desktop, tablet and mobile.
- Four subject overview cards.
- Interactive physics model with adjustable acceleration and time.
- Live calculations for final velocity (`v = at`) and distance (`s = ½at²`).
- No build tools or package installation required.

## Run locally

1. Download or clone this repository.
2. Open `index.html` in a modern browser.

For a local development server, you can also run:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Project structure

```text
openstem/
├── index.html
├── styles.css
├── script.js
├── CONTRIBUTING.md
├── CODE_OF_CONDUCT.md
├── LICENSE
└── README.md
```

## Contributing

Contributions are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening an issue or pull request. Possible contributions include improving explanations, fixing accessibility issues, translating content, and adding educational simulations.

## Project status

This is an early educational prototype. It currently contains a landing page and one simplified physics simulation. It does not yet include a full lesson library, user accounts, automated tests or a community of contributors. Please describe its current status accurately when sharing it.

## License

Released under the MIT License. See [LICENSE](LICENSE).
