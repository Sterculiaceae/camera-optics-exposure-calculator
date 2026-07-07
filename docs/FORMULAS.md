# 公式说明 / Formula Notes

## 中文

### 传感器尺寸

```text
传感器宽度 mm = 水平像素数 × 像元尺寸 um / 1000
传感器高度 mm = 垂直像素数 × 像元尺寸 um / 1000
传感器对角线 mm = sqrt(宽度^2 + 高度^2)
```

### 视场角

```text
视场角 = 2 × atan(传感器尺寸 / (2 × 焦距))
```

水平视场角使用传感器宽度，垂直视场角使用传感器高度，对角视场角使用传感器对角线。

### 物面投影与像素精度

```text
投影系数 = 距离因子 / 焦距
水平投影 = 传感器宽度 × 投影系数
垂直投影 = 传感器高度 × 投影系数
像素精度 um/px = 水平投影 / 水平像素数 × 1000
```

距离因子可按工作距离计算，也可按薄透镜近似使用 `工作距离 - 焦距`。

### 景深

```text
允许弥散圆 mm = 像元尺寸 um × 允许弥散圆像素数 / 1000
超焦距 = 焦距^2 / (光圈值 × 允许弥散圆) + 焦距
近端距离 = 超焦距 × 工作距离 / (超焦距 + 工作距离 - 焦距)
远端距离 = 超焦距 × 工作距离 / (超焦距 - (工作距离 - 焦距))
```

前景深为 `工作距离 - 近端距离`，后景深为 `远端距离 - 工作距离`。

### 运动曝光

```text
允许拖影 mm = 像素精度 mm/px × 允许拖影像素数
最大曝光 s = 允许拖影 mm / 运动速度 mm/s
建议曝光 = 最大曝光 × 0.8
```

## English

### Sensor Size

```text
Sensor width mm = horizontal pixels × pixel size um / 1000
Sensor height mm = vertical pixels × pixel size um / 1000
Sensor diagonal mm = sqrt(width^2 + height^2)
```

### Field of View Angle

```text
FOV angle = 2 × atan(sensor size / (2 × focal length))
```

Horizontal FOV uses sensor width, vertical FOV uses sensor height, and diagonal FOV uses the sensor diagonal.

### Object-Side Projection and Pixel Precision

```text
Projection factor = distance factor / focal length
Horizontal projection = sensor width × projection factor
Vertical projection = sensor height × projection factor
Pixel precision um/px = horizontal projection / horizontal pixels × 1000
```

The distance factor can use the working distance directly, or `working distance - focal length` for the thin-lens approximation.

### Depth of Field

```text
Circle of confusion mm = pixel size um × allowed CoC pixels / 1000
Hyperfocal distance = focal length^2 / (F-number × circle of confusion) + focal length
Near distance = hyperfocal × working distance / (hyperfocal + working distance - focal length)
Far distance = hyperfocal × working distance / (hyperfocal - (working distance - focal length))
```

Front DOF is `working distance - near distance`; rear DOF is `far distance - working distance`.

### Motion Exposure

```text
Allowed blur mm = pixel precision mm/px × allowed blur pixels
Maximum exposure s = allowed blur mm / speed mm/s
Recommended exposure = maximum exposure × 0.8
```
