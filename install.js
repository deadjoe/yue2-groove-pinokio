module.exports = {
  // Pinokio's AI setup preset (conda/git/ffmpeg/uv/huggingface, CUDA on NVIDIA).
  // The server checks it and redirects to /setup/ai before this script runs, the
  // same as every official launcher. Do not add an explicit kernel.bin.install:
  // it re-runs the whole preset, and its bun step fails on Windows when the
  // freshly unpacked bun.exe is still locked (Defender) during npm's rename.
  requires: {
    bundle: "ai"
  },
  run: [
    // Recover an empty app/ (Pinokio may create app/env before clone).
    // fs.rm instead of `rm -rf`: the default Windows shell is cmd.exe.
    {
      when: "{{!exists('app/pyproject.toml')}}",
      method: "fs.rm",
      params: {
        path: "app"
      }
    },
    {
      when: "{{!exists('app/pyproject.toml')}}",
      method: "shell.run",
      params: {
        message: "git clone --depth 1 https://github.com/deadjoe/yue2_groove.git app"
      }
    },

    {
      when: "{{platform === 'darwin'}}",
      method: "shell.run",
      params: {
        venv: "env",
        path: "app",
        message: [
          "uv pip install -e \".[yue2,gguf]\" --overrides overrides/macos.txt"
        ]
      }
    },
    {
      when: "{{platform === 'linux' || platform === 'win32'}}",
      method: "shell.run",
      params: {
        venv: "env",
        path: "app",
        message: [
          "uv pip install -e \".[yue2,gguf]\" --overrides overrides/linux.txt"
        ]
      }
    },

    // Repair Gradio assets using the app requirement, never an independent latest version.
    // The app's override file pins every shared package (Transformers, Hugging Face Hub, ...),
    // so no package is pinned here: a second pin would drift from the app's.
    {
      method: "shell.run",
      params: {
        venv: "env",
        path: "app",
        message: [
          "uv pip install --reinstall-package gradio -e . --overrides {{platform === 'darwin' ? 'overrides/macos.txt' : 'overrides/linux.txt'}}",
          "python -c \"from pathlib import Path; import gradio; p=Path(gradio.__file__).parent/'templates'/'frontend'/'index.html'; assert p.is_file(), p\""
        ]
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
    // CUDA torch for NVIDIA (PyPI's Windows torch wheel is CPU-only). No-op on macOS.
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

    // SheetSage2 is pinned to the revision groove is tested with: fc5537d1 (2026-12-08).
    // e8b16e3e..b83c3d79 did not load from a local directory under transformers 4.45
    // (groove issue #14). Keep the revision in step with update.js and the app's docs.
    {
      method: "hf.download",
      params: {
        path: "app",
        _: ["m-a-p/SheetSage2"],
        revision: "fc5537d158e6045d5f45b3410c831fce638ca4c1",
        "local-dir": "models/SheetSage2"
      }
    },
    {
      method: "script.start",
      params: { uri: "sheetsage.js" }
    },
    // SheetSage2 is an adapter on MERT-v2-FullSong, pinned to one commit in its
    // config.json. Fetch that exact snapshot into the HF cache now so Cover never
    // needs huggingface.co at run time (the adapter looks it up by commit hash).
    // Windows downloads one file at a time, here and for YuE2 below: without the right to create
    // symbolic links, huggingface_hub (before 1.33) can fail with WinError 1314 when several
    // files finish while it is still finding out that it has to copy instead.
    {
      method: "shell.run",
      params: {
        venv: ".venv-sheetsage2",
        path: "app",
        message: "python -c \"import json; from huggingface_hub import snapshot_download; c=json.load(open('models/SheetSage2/config.json', encoding='utf-8')); print(snapshot_download(c['base_model_name_or_path'], revision=c['base_model_revision'], max_workers={{platform === 'win32' ? 1 : 8}}))\""
      }
    },

    {
      method: "hf.download",
      params: {
        path: "app",
        _: ["m-a-p/YuE2-3B"],
        "max-workers": "{{platform === 'win32' ? 1 : 8}}"
      }
    },
    {
      method: "hf.download",
      params: {
        path: "app",
        _: ["m-a-p/YuE2-Vae"],
        "max-workers": "{{platform === 'win32' ? 1 : 8}}"
      }
    },

    {
      when: "{{platform === 'darwin'}}",
      method: "shell.run",
      params: {
        venv: "env",
        path: "app",
        message: "python scripts/mps_sdpa_check.py || true"
      }
    },

    {
      method: "shell.run",
      params: {
        venv: "env",
        path: "app",
        message: "python -c \"from pathlib import Path; import yue2_groove, yue2, gradio; p=Path(gradio.__file__).parent/'templates'/'frontend'/'index.html'; assert p.is_file(), p\""
      }
    },
    // torchaudio is in the check: its libtorchaudio extension is what fails to load
    // on a broken Windows install, and that must fail the install, not the first Cover.
    {
      method: "shell.run",
      params: {
        venv: ".venv-sheetsage2",
        path: "app",
        message: "python -c \"import torch, torchaudio, transformers\""
      }
    },
    {
      when: "{{gpu === 'nvidia'}}",
      method: "shell.run",
      params: {
        venv: "env",
        path: "app",
        message: "python -c \"import torch; assert torch.cuda.is_available(), 'torch ' + torch.__version__ + ' has no CUDA support'; print('CUDA torch', torch.__version__, torch.cuda.get_device_name(0))\""
      }
    },

    {
      method: "notify",
      params: {
        html: "<b>Install finished.</b><br/>Full app ready: YuE2 generation <b>and</b> SheetSage2 Cover (dual venv), plus the GGUF engine, used automatically on Apple Silicon and on cards under 16 GB (a different take for the same seed).<br/>YuE2 / SheetSage2 / MERT weights are <b>CC BY-NC 4.0</b> (non-commercial).<br/>SheetSage2 and its MERT-v2-FullSong base are downloaded; Cover needs no network.<br/>Click <b>Start</b> — UI opens in the SONG view."
      }
    }
  ]
}
