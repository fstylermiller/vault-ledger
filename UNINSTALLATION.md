# Uninstallation / Rollback Checklist

This document lists rollback steps for each component installed as part of the setup.

## 1) WSL Ubuntu

Unregister the Ubuntu distro (removes its files):
- `wsl --shutdown`
- `wsl --unregister Ubuntu`

Optional: remove WSL features entirely (Windows):
- Settings -> Apps -> Optional features -> Remove "Windows Subsystem for Linux"
- Settings -> Apps -> Optional features -> Remove "Virtual Machine Platform"

## 2) Visual Studio Code (Windows)

Uninstall:
- Settings -> Apps -> Installed apps -> Visual Studio Code -> Uninstall

Optional cleanup:
- `%APPDATA%\Code`
- `%USERPROFILE%\.vscode`

## 3) Docker Desktop (Windows)

Uninstall:
- Settings -> Apps -> Installed apps -> Docker Desktop -> Uninstall

Remove leftovers (optional):
- `%APPDATA%\Docker`
- `%LOCALAPPDATA%\Docker`
- `%LOCALAPPDATA%\Docker Desktop`
- `C:\ProgramData\DockerDesktop`

WSL cleanup (optional):
- `wsl --list --verbose`
- `wsl --shutdown`
- `wsl --unregister docker-desktop`
- `wsl --unregister docker-desktop-data`

## 4) Docker Engine in WSL (only if you installed it there)

Uninstall in WSL:
```
sudo apt remove -y docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin
sudo apt autoremove -y
```

Remove Docker data (optional):
```
sudo rm -rf /var/lib/docker /var/lib/containerd
```

Remove NVIDIA container runtime config (if set):
```
sudo rm -f /etc/docker/daemon.json
```

## 5) NVIDIA Container Toolkit (WSL)

Uninstall in WSL:
```
sudo apt remove -y nvidia-container-toolkit
sudo apt autoremove -y
```

Remove NVIDIA apt repo files (optional):
```
sudo rm -f /etc/apt/sources.list.d/nvidia-container-toolkit.list
sudo rm -f /etc/apt/keyrings/nvidia-container-toolkit.gpg
sudo apt update
```

## 6) Ollama (WSL)

Stop the server (if running in a shell): Ctrl+C

Remove binary:
```
sudo rm -f /usr/local/bin/ollama
```

Remove models and state:
```
rm -rf ~/.ollama
```

If you created a systemd service manually:
```
sudo rm -f /etc/systemd/system/ollama.service
sudo systemctl daemon-reload
```

## 7) CUDA Toolkit (Windows)

Uninstall:
- Settings -> Apps -> Installed apps -> NVIDIA CUDA Toolkit -> Uninstall

Remove leftovers (optional):
- `C:\Program Files\NVIDIA GPU Computing Toolkit\CUDA`
- `C:\ProgramData\NVIDIA Corporation\CUDA Samples`

## 8) Visual Studio Components (Windows)

Open Visual Studio Installer:
- Modify -> Uncheck CUDA-related components, including:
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
