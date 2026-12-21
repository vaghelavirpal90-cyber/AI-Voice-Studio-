# AI Voice Studio

A browser-based text-to-speech studio powered by the open-source Kokoro 82M model using `kokoro-js`.

## Features

- Type or paste a narration script (up to 12,000 characters)
- Choose from 28 supported English preset voices across US and UK accents
- Adjust the base speaking speed
- Optional Auto Voice Director: applies modest speed variation to paragraphs using simple punctuation and phrase cues; it is a lightweight heuristic, not a full emotion model
- Generate long scripts paragraph by paragraph
- Automatically merge generated paragraphs into one WAV file with short natural gaps
- Play and download the finished WAV
- Keep the latest 20 generations in browser-local IndexedDB history
- No API key required; scripts and history remain in the browser

## Run

Deploy the repository as a static website (for example, with GitHub Pages or Cloudflare Pages). Open `index.html` in a modern browser with an internet connection for the initial model download.

The first generation downloads model assets. Generation runs locally in the browser using WebGPU when available, with a WebAssembly fallback. Performance depends on the device and available memory. Keep the page open while the model loads and audio is generated.

## Model

Uses `onnx-community/Kokoro-82M-ONNX` with `kokoro-js@1.2.1`. Model files are downloaded from the model host at runtime. Review the model and library licenses before redistribution or commercial use.
