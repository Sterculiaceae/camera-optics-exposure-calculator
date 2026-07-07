# 相机视场与曝光计算工具 / Camera Optics & Exposure Calculator

## 中文

这是一个面向 Windows 11 和浏览器的相机光学计算工具，用于快速估算视场、物面投影、像素精度、景深范围，以及运动目标无明显拖影时的最大曝光时间。

### 功能

- 输入水平/垂直分辨率、像元尺寸、工作距离、焦距、光圈和允许弥散圆，实时计算水平视场角、垂直视场角、水平投影和垂直投影。
- 计算物面像素精度、前景深、后景深、总景深、光学放大率和传感器尺寸。
- 输入运动速度和允许拖影像素数，估算无明显拖影曝光上限和建议曝光。
- 支持传感器固定参数组：可选择、保存自定义参数组，并删除内置或自定义参数组。
- 支持单文件 HTML 直接打开，也支持 Electron Windows 桌面版。

### 快速使用

浏览器版：

```text
打开 src/camera-optics-exposure-calculator.html
```

Windows 11 点击即用版：

1. 在 GitHub Releases 下载 `CameraOpticsExposureCalculator-win11-x64.zip`。
2. 解压后双击 `CameraOpticsExposureCalculator.exe`。
3. 数据只保存在本机浏览器/Electron 的本地存储中，不上传到服务器。

### 本地开发

```powershell
cd desktop
pnpm install
pnpm start
```

打包 Windows 便携版：

```powershell
cd desktop
pnpm run package:win
```

### 公式说明

核心公式见 [docs/FORMULAS.md](docs/FORMULAS.md)。

### 许可证

本项目使用 MIT License 开放。

---

## English

Camera Optics & Exposure Calculator is a Windows 11 and browser-based tool for estimating camera field of view, object-side projection size, pixel precision, depth of field, and the maximum exposure time before visible motion blur appears.

### Features

- Enter horizontal/vertical resolution, pixel size, working distance, focal length, aperture, and allowable circle of confusion to calculate horizontal/vertical field of view and object-side projection.
- Calculate object-side pixel precision, front depth of field, rear depth of field, total depth of field, optical magnification, and sensor size.
- Enter target speed and allowed blur in pixels to estimate the blur-free exposure limit and a recommended exposure value.
- Use sensor presets: select built-in presets, save custom presets, and delete built-in or custom presets.
- Run as a standalone HTML file or as an Electron desktop app for Windows.

### Quick Start

Browser version:

```text
Open src/camera-optics-exposure-calculator.html
```

Windows 11 portable version:

1. Download `CameraOpticsExposureCalculator-win11-x64.zip` from GitHub Releases.
2. Extract it and double-click `CameraOpticsExposureCalculator.exe`.
3. Data is stored locally in the browser/Electron local storage. No server upload is used.

### Local Development

```powershell
cd desktop
pnpm install
pnpm start
```

Package the Windows portable app:

```powershell
cd desktop
pnpm run package:win
```

### Formulas

See [docs/FORMULAS.md](docs/FORMULAS.md) for the main formulas.

### License

This project is open-sourced under the MIT License.
