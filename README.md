# TCS34725 Color Sensor - MakeCode Extension (FIXED)

This is a **working** MakeCode extension for the TCS34725 RGB color sensor for BBC micro:bit. This fixed version properly connects the TypeScript blocks to the Adafruit C++ driver.

## Hardware Setup

### TCS34725 Module Wiring

Connect the TCS34725 sensor to your micro:bit using I2C:

| TCS34725 Pin | micro:bit Pin | Description |
|-------------|---------------|-------------|
| VCC/VIN     | 3V            | Power (3.3V) |
| GND         | GND           | Ground |
| SDA         | Pin 20        | I2C Data |
| SCL         | Pin 19        | I2C Clock |
| LED         | *(optional)*  | White LED control (leave disconnected or connect to 3V) |

**Important Notes:**
- The TCS34725 uses I2C address `0x29`
- Make sure your sensor has the LED turned on for better readings
- Keep the sensor close to the object you want to measure (5-10mm distance works best)

## Installation

### Option 1: Add as Extension in MakeCode

1. Go to https://makecode.microbit.org/
2. Click **New Project**
3. Click **Extensions** under the gearwheel menu
4. Enter your GitHub repository URL: `https://github.com/YOUR_USERNAME/pxt-tcs34725-fixed`
5. Click the extension to add it to your project

### Option 2: Import URL

1. Go to https://makecode.microbit.org/
2. Click **Import**
3. Click **Import URL**
4. Paste your repository URL and click **Import**

## Usage Guide

### Basic Functions

#### Initialize Sensor (Optional - auto-initializes on first use)
```blocks
TCS34725.init()
```
Initializes the color sensor. This is called automatically when you first read a color value, but you can call it manually if you want to check if the sensor is connected.

#### Read Individual Color Channels (0-255)

**Read Red Value:**
```blocks
basic.showNumber(TCS34725.red())
```
Returns red color intensity (0-255). Higher values = more red.

**Read Green Value:**
```blocks
basic.showNumber(TCS34725.green())
```
Returns green color intensity (0-255). Higher values = more green.

**Read Blue Value:**
```blocks
basic.showNumber(TCS34725.blue())
```
Returns blue color intensity (0-255). Higher values = more blue.

#### Read Light Level

**Read Clear/Brightness Value:**
```blocks
basic.showNumber(TCS34725.clear())
```
Returns overall light intensity (0-65535). Use this to measure brightness.

**Read Lux (Illuminance):**
```blocks
basic.showNumber(TCS34725.lux())
```
Returns light level in lux units (standard illuminance measurement).

#### Color Temperature

**Read Color Temperature in Kelvin:**
```blocks
basic.showNumber(TCS34725.colorTemperature())
```
Returns color temperature in Kelvin. Examples:
- 2700K = Warm white (incandescent bulb)
- 5000K = Daylight
- 6500K = Cool white (daylight LED)

#### Advanced Color Detection

**Get RGB as Packed Number:**
```blocks
let color = TCS34725.rgbColor()
```
Returns color as a single number in format 0xRRGGBB (useful for NeoPixels).

**Check if Specific Color is Detected:**
```blocks
if (TCS34725.isColor(255, 0, 0, 20)) {
    basic.showString("RED")
}
```
Checks if detected color matches the specified RGB values within tolerance.
- First 3 numbers: target R, G, B values (0-255)
- Last number: tolerance (how close it needs to match, default 20)

## Complete Examples

### Example 1: Display RGB Values on Serial

```blocks
basic.forever(function () {
    serial.writeLine("Red: " + TCS34725.red())
    serial.writeLine("Green: " + TCS34725.green())
    serial.writeLine("Blue: " + TCS34725.blue())
    serial.writeLine("---")
    basic.pause(1000)
})
```

### Example 2: Simple Color Detection

```blocks
basic.forever(function () {
    if (TCS34725.isColor(255, 0, 0, 30)) {
        basic.showString("R")
    } else if (TCS34725.isColor(0, 255, 0, 30)) {
        basic.showString("G")
    } else if (TCS34725.isColor(0, 0, 255, 30)) {
        basic.showString("B")
    } else {
        basic.showIcon(IconNames.No)
    }
    basic.pause(500)
})
```

### Example 3: Color-Based LED Control with NeoPixels

```blocks
let strip = neopixel.create(DigitalPin.P0, 8, NeoPixelMode.RGB)

basic.forever(function () {
    let r = TCS34725.red()
    let g = TCS34725.green()
    let b = TCS34725.blue()

    strip.showColor(neopixel.rgb(r, g, b))
    basic.pause(100)
})
```

### Example 4: Light Level Monitor

```blocks
basic.forever(function () {
    let brightness = TCS34725.lux()

    if (brightness < 10) {
        basic.showString("DARK")
    } else if (brightness < 100) {
        basic.showString("DIM")
    } else if (brightness < 500) {
        basic.showString("NORMAL")
    } else {
        basic.showString("BRIGHT")
    }
    basic.pause(1000)
})
```

## Troubleshooting

### Problem: All values show 0

**Causes & Solutions:**

1. **Wiring Issue**
   - Check all connections (especially SDA to Pin 20, SCL to Pin 19)
   - Verify 3V and GND connections
   - Make sure wires are firmly connected

2. **Sensor Not Powered**
   - Verify the sensor LED turns on (if it has one)
   - Check voltage with multimeter (should be ~3.3V)

3. **Sensor Not Initialized**
   - Add `TCS34725.init()` at the start of your program
   - Check serial output for initialization errors

4. **I2C Address Conflict**
   - Make sure no other I2C devices use address 0x29
   - Try disconnecting other I2C sensors

5. **Sensor Covered**
   - Make sure nothing is blocking the sensor
   - Position sensor 5-10mm from the object

### Problem: Values are unstable/jumping around

**Solutions:**
- Increase pause time between readings (try 200-500ms)
- Ensure stable lighting conditions
- Keep sensor at consistent distance from object
- Use a higher tolerance value in `isColor()` function

### Problem: Colors don't match expected values

**Solutions:**
- Calibrate by reading known colors (white, red, green, blue)
- Adjust tolerance values
- Consider ambient lighting (use in consistent lighting)
- Remember: values are relative, not absolute color measurements

## Technical Reference

### Function Return Values

| Function | Return Type | Range | Description |
|----------|------------|-------|-------------|
| `red()` | number | 0-255 | Normalized red intensity |
| `green()` | number | 0-255 | Normalized green intensity |
| `blue()` | number | 0-255 | Normalized blue intensity |
| `clear()` | number | 0-65535 | Raw brightness value |
| `lux()` | number | 0-65535 | Illuminance in lux |
| `colorTemperature()` | number | 1000-10000+ | Color temp in Kelvin |
| `rgbColor()` | number | 0x000000-0xFFFFFF | Packed RGB value |
| `isColor()` | boolean | true/false | Color match result |

### Sensor Specifications (TCS34725)

- **Interface:** I2C (address 0x29)
- **Supply Voltage:** 2.7V - 3.6V
- **Current:** 235μA (typical)
- **Integration Time:** 50ms (default in this library)
- **Gain:** 4x (default in this library)
- **Photodiodes:** 4 channels (Red, Green, Blue, Clear)
- **Sensitivity:** Covers visible spectrum 400-700nm

## Credits

Based on:
- Original extension by BrightWearables
- Adafruit TCS34725 Arduino library
- Fixed and enhanced C++ bindings implementation

## License

MIT License

## Support

If you encounter issues:
1. Check the Troubleshooting section above
2. Verify wiring connections
3. Test with example code
4. Check that the extension is properly imported in MakeCode
