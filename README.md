# dsh-taiji-spinner

Turns DeepSeek Harness's ongoing spinners into a slowly rotating taiji (yin-yang) disc.

The figure is drawn as a CSS mask over `currentColor`, so it inherits the active theme color and stays round even under themes that apply superellipse corners to every element. It supports the sidebar, status area, and inline spinner sizes, and respects `prefers-reduced-motion`.

## Install

```sh
dsh plugin --profile web add github:fathe2012/dsh-taiji-spinner
```

Replace `fathe2012` with the GitHub account hosting this repository.

## What it changes

The Client module injects a small style sheet that targets `span[data-state="ongoing"]`, replaces the stock nested spinner layers with the taiji mask, and sizes the eyes for smaller inline spinners.

No Host-side services or permissions are required.
