module.exports = {
  requires: {
    bundle: "ai"
  },
  run: [
    // Launcher scripts first (same as Pinokio's yue example), then the app.
    {
      method: "shell.run",
      params: {
        message: "git pull --ff-only"
      }
    },
    {
      method: "shell.run",
      params: {
        path: "app",
        message: "git pull --ff-only"
      }
    },
    {
      when: "{{platform === 'darwin'}}",
      method: "shell.run",
      params: {
        venv: "env",
        path: "app",
        message: "uv pip install -e \".[yue2,gguf]\" --overrides overrides/macos.txt"
      }
    },
    {
      when: "{{platform === 'linux' || platform === 'win32'}}",
      method: "shell.run",
      params: {
        venv: "env",
        path: "app",
        message: "uv pip install -e \".[yue2,gguf]\" --overrides overrides/linux.txt"
      }
    },
    // The optional GGUF engine (docs/GGUF_ENGINE.md): this platform's yue2.cpp binaries from
    // the app's release into app/bin/yue2cpp. Idempotent (an install at the pinned commit is
    // kept). Not fatal: without the binaries the app runs exactly as before and its log says
    // that the engine would fit a small card.
    {
      method: "shell.run",
      params: {
        venv: "env",
        path: "app",
        message: "python -m yue2_groove.gguf_engine install --tag latest || echo GGUF engine binaries not installed - the app keeps the PyTorch engine"
      }
    },
    // Keep CUDA torch on NVIDIA if the reinstall above pulled PyPI's wheel back in.
    {
      method: "script.start",
      params: {
        uri: "torch.js",
        params: {
          path: "app",
          venv: "env"
        }
      }
    },
    // Put SheetSage2 on the revision install.js pins (a no-op when already there). Only the
    // remote code and config change between pins; the weights (model.safetensors) are the same
    // file, so the move is a small download. transformers refreshes its module cache itself.
    {
      when: "{{exists('app/.venv-sheetsage2')}}",
      method: "hf.download",
      params: {
        path: "app",
        _: ["m-a-p/SheetSage2"],
        revision: "fc5537d158e6045d5f45b3410c831fce638ca4c1",
        "local-dir": "models/SheetSage2"
      }
    },
    {
      when: "{{exists('app/.venv-sheetsage2') && exists('app/models/SheetSage2/requirements.txt')}}",
      method: "script.start",
      params: { uri: "sheetsage.js" }
    },
    // Existing installs: fetch the pinned MERT-v2-FullSong snapshot (cache hit = instant).
    // One file at a time on Windows: see install.js (WinError 1314).
    {
      when: "{{exists('app/.venv-sheetsage2') && exists('app/models/SheetSage2/config.json')}}",
      method: "shell.run",
      params: {
        venv: ".venv-sheetsage2",
        path: "app",
        message: "python -c \"import json; from huggingface_hub import snapshot_download; c=json.load(open('models/SheetSage2/config.json', encoding='utf-8')); print(snapshot_download(c['base_model_name_or_path'], revision=c['base_model_revision'], max_workers={{platform === 'win32' ? 1 : 8}}))\""
      }
    },
    {
      method: "shell.run",
      params: {
        venv: "env",
        path: "app",
        message: "python -c \"import yue2_groove, yue2, gradio\""
      }
    },
    // Catch a broken SheetSage2 venv (e.g. libtorchaudio.pyd present but not
    // loadable on Windows) here instead of at the first Cover transcription.
    {
      when: "{{exists('app/.venv-sheetsage2')}}",
      method: "shell.run",
      params: {
        venv: ".venv-sheetsage2",
        path: "app",
        message: "python -c \"import torch, torchaudio, transformers\""
      }
    },
    {
      method: "notify",
      params: {
        html: "Updated (groove + SheetSage2 deps + GGUF engine binaries). Click <b>Start</b> to relaunch."
      }
    }
  ]
}
