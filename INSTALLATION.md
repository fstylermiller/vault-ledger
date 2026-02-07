# Installation

This document records the steps used to set up Docker, NVIDIA CUDA/WSL GPU support, and Ollama for this project. It is intended as a repeatable reference.

## 1) WSL Ubuntu

Install and run the Ubuntu distro in WSL2.

1. In Windows (PowerShell or Command Prompt):
   - `wsl --install -d Ubuntu`
2. Launch Ubuntu from the Start Menu to complete initial setup.
3. Verify WSL version:
   - `wsl --list --verbose`
   - Ensure Ubuntu shows version 2.
4. Update packages in Ubuntu:
   - `sudo apt update && sudo apt upgrade -y`

Notes:
- To open Ubuntu later, launch it from the Start Menu or run `wsl -d Ubuntu`.

## 2) Visual Studio Code (Windows)

Install Visual Studio Code:
- https://code.visualstudio.com/

Recommended extension for WSL work:
- WSL (Microsoft)

## 3) Docker (WSL + Windows)

Recommended setup: Docker Desktop for Windows with WSL2 integration.

1. Install Docker Desktop:
   - https://www.docker.com/products/docker-desktop/
2. In Docker Desktop, enable WSL2 backend:
   - Settings -> General -> Use WSL 2 based engine
3. Enable WSL integration for your distro:
   - Settings -> Resources -> WSL Integration -> Enable Ubuntu
4. Validate in WSL:
   - `docker --version`
   - `docker compose version`
   - `docker info`

Notes:
- There is no `docker.service` inside WSL when using Docker Desktop. Start/stop Docker Desktop from Windows.

## 4) NVIDIA CUDA on Windows

Follow the official CUDA installation guide for Windows:
- https://docs.nvidia.com/cuda/cuda-installation-guide-microsoft-windows/

This includes:
- NVIDIA CUDA Toolkit (Windows)
- Required Visual Studio components (C++ build tools, MSVC, Windows SDK, etc.)

Visual Studio components installed:
- .NET Framework 4.8 SDK
- .NET Framework 4.7.2 targeting pack
- C# and Visual Basic Roslyn compilers
- MSBuild
- .NET Framework 4.8.1 SDK
- .NET Framework 4.8.1 targeting pack
- MSVC Build Tools for x64/x86 (Latest)
- Windows 11 SDK (10.0.26100.1715)
- C++ ATL for x64/x86 (Latest MSVC)
- C++ MFC for x64/x86 (Latest MSVC)
- C++ CMake tools for Windows
- .NET Framework 4.6.1 targeting pack
- MSVC v143 - VS 2022 C++ x64/x86 build tools
- C++/CLI support for v143 build tools

## 5) WSL GPU Access

Verify the GPU is visible in WSL:
- `nvidia-smi`

If this fails, install/update the Windows NVIDIA driver with WSL support:
- https://www.nvidia.com/download/index.aspx

## 6) NVIDIA Container Toolkit (WSL)

Required only if you want Docker GPU access from WSL.

```
sudo apt update
sudo apt install -y curl ca-certificates gnupg
sudo install -m 0755 -d /etc/apt/keyrings
curl -fsSL https://nvidia.github.io/libnvidia-container/gpgkey | sudo gpg --dearmor -o /etc/apt/keyrings/nvidia-container-toolkit.gpg
curl -s -L https://nvidia.github.io/libnvidia-container/stable/deb/nvidia-container-toolkit.list | \
  sed 's#deb https://#deb [signed-by=/etc/apt/keyrings/nvidia-container-toolkit.gpg] https://#g' | \
  sudo tee /etc/apt/sources.list.d/nvidia-container-toolkit.list
sudo apt update
sudo apt install -y nvidia-container-toolkit
```

Configure Docker runtime:
```
sudo nvidia-ctk runtime configure --runtime=docker
```

Note:
- If you are using Docker Desktop, restart Docker Desktop from Windows (not via `service docker restart` in WSL).

Optional GPU test:
```
docker run --rm --gpus all nvidia/cuda:12.3.2-base-ubuntu22.04 nvidia-smi
```

## 7) Ollama (WSL)

Install:
```
curl -fsSL https://ollama.com/install.sh | sh
```

Start the server:
```
ollama serve
```

Pull and run a model:
```
ollama pull nomic-embed-text
ollama run nomic-embed-text
```

Optional GPU usage check:
```
watch -n 1 nvidia-smi
```
