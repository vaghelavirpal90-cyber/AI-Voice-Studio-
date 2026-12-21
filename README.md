# AI Voice Studio

A browser-based text-to-speech studio powered by the open-source Kokoro 82M model through Transformers.js.

## Features

- Paste or type a narration script
- Choose a supported language and preset voice
- Adjust speaking speed
- Generate and preview speech in the browser
- Download generated audio as WAV
- No API key required

## Run

Deploy the repository as a static website (for example, with Cloudflare Pages or GitHub Pages). Open `index.html` in a modern browser with an internet connection for the initial model download.

The first generation downloads model assets. Generation runs locally in the browser using WebAssembly; performance depends on the device and available memory. Keep the page open while the model loads and audio is generated.

## Model

Uses `onnx-community/Kokoro-82M-v1.0-ONNX` with `@huggingface/transformers`.

Model files are downloaded from the model host at runtime. Review the model and library licenses before redistribution or commercial use.
