# TCS34725 Color Sensor - Complete Usage Manual

## Table of Contents
1. [Introduction](#introduction)
2. [Hardware Setup](#hardware-setup)
3. [Installation](#installation)
4. [Understanding Color Sensors](#understanding-color-sensors)
5. [Available Functions](#available-functions)
6. [Step-by-Step Tutorials](#step-by-step-tutorials)
7. [Common Use Cases](#common-use-cases)
8. [Tips and Best Practices](#tips-and-best-practices)
9. [Troubleshooting](#troubleshooting)

---

## Introduction

The TCS34725 is a digital RGB color sensor that can detect and measure colors. It works by:
- Shining a white LED on an object
- Measuring how much red, green, and blue light reflects back
- Converting these measurements into numbers you can use

**What can you do with it?**
- Sort objects by color
- Detect specific colors (red, green, blue, etc.)
- Measure light levels
- Create color-following robots
- Build color-matching games

---

## Hardware Setup

### What You Need
- BBC micro:bit (v1 or v2)
- TCS34725 color sensor module
- 4 jumper wires (female-to-male or female-to-female depending on your sensor)
- Micro USB cable for programming

### Wiring Diagram

```
TCS34725 Module          BBC micro:bit
┌─────────────┐         ┌──────────────┐
│             │         │              │
│  VCC (VIN) ├─────────┤ 3V           │  (Red wire)
│             │         │              │
│  GND       ├─────────┤ GND          │  (Black wire)
│             │         │              │
│  SDA       ├─────────┤ Pin 20 (SDA) │  (Yellow/White wire)
│             │         │              │
│  SCL       ├─────────┤ Pin 19 (SCL) │  (Green/Blue wire)
│             │         │              │
│  LED       │ (optional - leave disconnected)
└─────────────┘         └──────────────┘
```

### Connection Details

| TCS34725 Pin | micro:bit Pin | Wire Color (typical) | Purpose |
|-------------|---------------|---------------------|---------|
| VCC or VIN  | 3V            | Red                 | Power supply (3.3V) |
| GND         | GND           | Black               | Ground |
| SDA         | Pin 20        | Yellow/White        | I2C Data line |
| SCL         | Pin 19        | Green/Blue          | I2C Clock line |
| LED         | (not used)    | -                   | LED control (optional) |

**Important Wiring Notes:**
- ⚠️ **Do NOT connect to 5V** - only use 3V
- The sensor uses I2C address `0x29` (fixed, cannot be changed)
- Make sure connections are firm and secure
- Keep wires as short as possible to avoid interference

### Physical Setup Tips

1. **Distance from object:** Keep sensor 5-10mm (¼ inch) from the object
2. **Lighting:** For best results, use consistent ambient lighting
3. **Sensor orientation:** Point the sensor directly at the object
4. **Surface:** Flat, matte surfaces work better than shiny/glossy ones

---

## Installation

### Step 1: Create/Open MakeCode Project

1. Go to https://makecode.microbit.org/
2. Click **"New Project"**
3. Give it a name (e.g., "Color Sensor Test")

### Step 2: Add the Extension

1. Click the **gear icon** (⚙️) at the top right
2. Select **"Extensions"**
3. In the search box, enter your GitHub URL:
   ```
   https://github.com/YOUR_USERNAME/pxt-tcs34725-fixed
   ```
4. Click on the extension card when it appears
5. Wait for it to load (you'll see a progress bar)

### Step 3: Verify Installation

After installation, you should see a new **"TCS34725"** category in the block menu (it will be colored teal/cyan).

---

## Understanding Color Sensors

### How RGB Color Works

All colors on screens and sensors are made from three primary colors:
- **Red (R)**: 0-255 (0 = no red, 255 = maximum red)
- **Green (G)**: 0-255 (0 = no green, 255 = maximum green)
- **Blue (B)**: 0-255 (0 = no blue, 255 = maximum blue)

**Common Color Examples:**

| Color   | Red | Green | Blue | Description |
|---------|-----|-------|------|-------------|
| Black   | 0   | 0     | 0    | No light detected |
| White   | 255 | 255   | 255  | All colors at maximum |
| Red     | 255 | 0     | 0    | Only red channel |
| Green   | 0   | 255   | 0    | Only green channel |
| Blue    | 0   | 0     | 255  | Only blue channel |
| Yellow  | 255 | 255   | 0    | Red + Green |
| Cyan    | 0   | 255   | 255  | Green + Blue |
| Magenta | 255 | 0     | 255  | Red + Blue |
| Orange  | 255 | 165   | 0    | Mostly red, some green |

### Understanding Sensor Readings

**Important Concepts:**

1. **Normalized Values (0-255):**
   - Functions like `red()`, `green()`, `blue()` return 0-255
   - These are adjusted for brightness automatically
   - Use these for color detection and matching

2. **Raw Values (0-65535):**
   - The `clear()` function returns raw brightness
   - Higher numbers = more light detected
   - Use this to measure overall brightness

3. **Color Temperature (Kelvin):**
   - Measures the "warmth" or "coolness" of light
   - 2700K = warm (like incandescent bulb)
   - 5000K = neutral daylight
   - 6500K+ = cool white

4. **Lux (Illuminance):**
   - Standard unit for light level measurement
   - 0-10 lux = very dark
   - 10-100 lux = dim room
   - 100-500 lux = well-lit room
   - 500+ lux = bright/outdoor

---

## Available Functions

### Basic Color Reading Functions

#### 1. `TCS34725.red()` → Returns: 0-255
Returns the red color intensity.

**When to use:** Detecting red objects or measuring red content.

**Example:**
```javascript
let redValue = TCS34725.red()
if (redValue > 200) {
    basic.showString("Very Red!")
}
```

---

#### 2. `TCS34725.green()` → Returns: 0-255
Returns the green color intensity.

**When to use:** Detecting green objects or measuring green content.

**Example:**
```javascript
let greenValue = TCS34725.green()
basic.showNumber(greenValue)
```

---

#### 3. `TCS34725.blue()` → Returns: 0-255
Returns the blue color intensity.

**When to use:** Detecting blue objects or measuring blue content.

**Example:**
```javascript
let blueValue = TCS34725.blue()
if (blueValue > greenValue && blueValue > redValue) {
    basic.showString("BLUE")
}
```

---

#### 4. `TCS34725.clear()` → Returns: 0-65535
Returns overall brightness/light intensity.

**When to use:** Measuring total light level without caring about color.

**Example:**
```javascript
let brightness = TCS34725.clear()
if (brightness < 1000) {
    basic.showString("DARK")
} else {
    basic.showString("BRIGHT")
}
```

---

### Advanced Functions

#### 5. `TCS34725.lux()` → Returns: 0-65535
Returns illuminance in lux (standard light measurement unit).

**When to use:** Measuring room brightness or outdoor/indoor detection.

**Example:**
```javascript
let lightLevel = TCS34725.lux()
if (lightLevel > 1000) {
    basic.showString("Outdoor")
} else if (lightLevel > 100) {
    basic.showString("Indoor")
} else {
    basic.showString("Dark")
}
```

---

#### 6. `TCS34725.colorTemperature()` → Returns: 1000-10000+
Returns color temperature in Kelvin.

**When to use:** Identifying light sources (LED vs incandescent vs daylight).

**Example:**
```javascript
let temp = TCS34725.colorTemperature()
if (temp < 3500) {
    basic.showString("Warm")
} else if (temp < 5500) {
    basic.showString("Neutral")
} else {
    basic.showString("Cool")
}
```

---

#### 7. `TCS34725.rgbColor()` → Returns: 0x000000-0xFFFFFF
Returns RGB color as a single packed number (format: 0xRRGGBB).

**When to use:** Sending color to NeoPixels or storing color as one value.

**Example:**
```javascript
let color = TCS34725.rgbColor()
// Can be used directly with NeoPixels
strip.showColor(color)
```

---

#### 8. `TCS34725.isColor(r, g, b, tolerance)` → Returns: true/false
Checks if detected color matches specified RGB values within tolerance.

**Parameters:**
- `r`: Target red value (0-255)
- `g`: Target green value (0-255)
- `b`: Target blue value (0-255)
- `tolerance`: How close it needs to match (0-100, default 20)

**When to use:** Detecting specific colors for sorting or triggering actions.

**Example:**
```javascript
// Check if object is red (with tolerance of 30)
if (TCS34725.isColor(255, 0, 0, 30)) {
    basic.showString("RED!")
}
```

---

#### 9. `TCS34725.init()` → Returns: true/false
Manually initialize the sensor.

**When to use:** Usually not needed (auto-initializes), but useful for checking if sensor is connected.

**Example:**
```javascript
if (TCS34725.init()) {
    basic.showIcon(IconNames.Yes)
} else {
    basic.showIcon(IconNames.No)
}
```

---

## Step-by-Step Tutorials

### Tutorial 1: First Time Setup - Test Your Sensor

**Goal:** Make sure your sensor is wired correctly and working.

**Steps:**

1. Wire your sensor as shown in the wiring diagram
2. Create a new MakeCode project
3. Add the TCS34725 extension
4. Switch to **JavaScript** view (toggle at top)
5. Enter this code:

```javascript
basic.forever(function () {
    // Try to read red value
    let r = TCS34725.red()

    // Show on micro:bit display
    basic.showNumber(r)

    // Wait half a second
    basic.pause(500)
})
```

6. Download to your micro:bit
7. Point the sensor at a red object

**Expected Result:** You should see numbers changing on the display. Red objects should show higher numbers (150-255).

**If you see only zeros:** Check the Troubleshooting section.

---

### Tutorial 2: Detect Red, Green, and Blue Objects

**Goal:** Make the micro:bit recognize and display which color it sees.

```javascript
basic.forever(function () {
    // Check for RED
    if (TCS34725.isColor(255, 0, 0, 40)) {
        basic.showString("R")
    }
    // Check for GREEN
    else if (TCS34725.isColor(0, 255, 0, 40)) {
        basic.showString("G")
    }
    // Check for BLUE
    else if (TCS34725.isColor(0, 0, 255, 40)) {
        basic.showString("B")
    }
    // No recognizable color
    else {
        basic.showString("?")
    }

    basic.pause(300)
})
```

**How to use:**
1. Point sensor at a red object → micro:bit shows "R"
2. Point at green object → shows "G"
3. Point at blue object → shows "B"

---

### Tutorial 3: Serial Monitor - See All Color Data

**Goal:** View detailed color information on your computer.

```javascript
basic.forever(function () {
    serial.writeLine("===== COLOR SENSOR =====")
    serial.writeLine("Red:   " + TCS34725.red())
    serial.writeLine("Green: " + TCS34725.green())
    serial.writeLine("Blue:  " + TCS34725.blue())
    serial.writeLine("Clear: " + TCS34725.clear())
    serial.writeLine("Lux:   " + TCS34725.lux())
    serial.writeLine("Temp:  " + TCS34725.colorTemperature() + "K")
    serial.writeLine("")

    basic.pause(1000)
})
```

**How to view serial output:**
1. In MakeCode, click **"Show console Device"** or **"Show data"**
2. The panel will open at the bottom
3. Point sensor at different objects and watch the values change

---

### Tutorial 4: Color-Following Robot

**Goal:** Make robot motors respond to detected colors.

```javascript
basic.forever(function () {
    let r = TCS34725.red()
    let g = TCS34725.green()
    let b = TCS34725.blue()

    // If red is strongest, turn right
    if (r > g && r > b && r > 100) {
        // Add your motor control code here
        pins.digitalWritePin(DigitalPin.P1, 1)  // Example
        basic.showArrow(ArrowNames.East)
    }
    // If green is strongest, go forward
    else if (g > r && g > b && g > 100) {
        // Add your motor control code here
        pins.digitalWritePin(DigitalPin.P2, 1)  // Example
        basic.showArrow(ArrowNames.North)
    }
    // If blue is strongest, turn left
    else if (b > r && b > g && b > 100) {
        // Add your motor control code here
        pins.digitalWritePin(DigitalPin.P3, 1)  // Example
        basic.showArrow(ArrowNames.West)
    }
    // No strong color, stop
    else {
        basic.showIcon(IconNames.Square)
    }

    basic.pause(100)
})
```

---

### Tutorial 5: Light Level Monitor

**Goal:** Detect if you're indoors or outdoors based on light level.

```javascript
basic.forever(function () {
    let lightLevel = TCS34725.lux()

    if (lightLevel < 10) {
        basic.showString("DARK")
    } else if (lightLevel < 100) {
        basic.showString("DIM")
    } else if (lightLevel < 500) {
        basic.showString("INDOOR")
    } else {
        basic.showString("OUTDOOR")
    }

    basic.pause(1000)
})
```

---

## Common Use Cases

### Use Case 1: Color Sorting Machine

```javascript
input.onButtonPressed(Button.A, function () {
    // Read color
    let r = TCS34725.red()
    let g = TCS34725.green()
    let b = TCS34725.blue()

    // Determine which color is dominant
    if (r > g && r > b) {
        basic.showString("RED BIN")
        // Activate servo to sort to red bin
    } else if (g > r && g > b) {
        basic.showString("GREEN BIN")
        // Activate servo to sort to green bin
    } else if (b > r && b > g) {
        basic.showString("BLUE BIN")
        // Activate servo to sort to blue bin
    } else {
        basic.showString("REJECT")
    }
})
```

---

### Use Case 2: Traffic Light Detector

```javascript
basic.forever(function () {
    // Check for red (stop)
    if (TCS34725.isColor(255, 0, 0, 50)) {
        basic.showIcon(IconNames.No)
        basic.pause(500)
    }
    // Check for green (go)
    else if (TCS34725.isColor(0, 255, 0, 50)) {
        basic.showIcon(IconNames.Yes)
        basic.pause(500)
    }
    // Check for yellow/amber (caution)
    else if (TCS34725.isColor(255, 255, 0, 50)) {
        basic.showIcon(IconNames.Scissors)
        basic.pause(500)
    }

    basic.pause(200)
})
```

---

### Use Case 3: Rainbow LED Display

```javascript
// Requires NeoPixel extension
let strip = neopixel.create(DigitalPin.P0, 8, NeoPixelMode.RGB)

basic.forever(function () {
    // Read color from sensor
    let color = TCS34725.rgbColor()

    // Display on NeoPixel strip
    strip.showColor(color)

    basic.pause(100)
})
```

---

## Tips and Best Practices

### Getting Accurate Readings

1. **Consistent Distance:** Keep sensor 5-10mm from object
2. **Stable Lighting:** Avoid changing ambient light
3. **Calibration:** Test with known colors first
4. **Pause Between Readings:** Use `basic.pause(100)` or more

### Choosing Tolerance Values

The `tolerance` parameter in `isColor()` affects detection:

- **Low tolerance (0-20):** Very strict matching, exact colors only
- **Medium tolerance (20-40):** Good for general color detection
- **High tolerance (40-100):** Loose matching, similar colors accepted

```javascript
// Strict - only pure red
TCS34725.isColor(255, 0, 0, 10)

// Normal - red-ish objects
TCS34725.isColor(255, 0, 0, 30)

// Loose - anything reddish
TCS34725.isColor(255, 0, 0, 60)
```

### Optimizing Performance

```javascript
// BAD - reading multiple times per loop
basic.forever(function () {
    if (TCS34725.red() > 200) { }
    if (TCS34725.red() > 150) { }  // Reads sensor again!
})

// GOOD - read once, use multiple times
basic.forever(function () {
    let r = TCS34725.red()  // Read once
    if (r > 200) { }
    if (r > 150) { }  // Use stored value
})
```

---

## Troubleshooting

### Problem: All values show 0

**Possible causes and solutions:**

1. **Wiring error**
   - ✅ Check: SDA → Pin 20, SCL → Pin 19
   - ✅ Check: VCC → 3V (NOT 5V)
   - ✅ Check: GND → GND
   - ✅ Try: Reconnect all wires firmly

2. **Sensor not powered**
   - ✅ Check: micro:bit is powered on
   - ✅ Check: Sensor LED is on (if it has one)

3. **Wrong extension**
   - ✅ Make sure you're using the FIXED extension
   - ✅ Remove old BrightWearables extension if present

4. **Sensor too far/covered**
   - ✅ Move sensor closer to object (5-10mm)
   - ✅ Make sure nothing is covering the sensor

---

### Problem: Values are unstable/jumping

**Solutions:**
- Increase `basic.pause()` time to 200-500ms
- Hold sensor steady at consistent distance
- Eliminate flickering lights
- Test in stable lighting conditions

---

### Problem: Colors not recognized correctly

**Solutions:**
- Adjust tolerance values (try 30-50)
- Calibrate by reading known colors first
- Check ambient lighting (too bright/dark affects readings)
- Test with matte surfaces (not glossy/shiny)

---

### Problem: Sensor works sometimes but not always

**Solutions:**
- Check for loose wire connections
- Verify power supply is stable
- Add `TCS34725.init()` at start of program
- Test with fresh batteries

---

## Next Steps

Once you're comfortable with the basics:

1. **Combine with other sensors:** Use with distance sensors for smart robots
2. **Add servos:** Build color-sorting mechanisms
3. **Use with radio:** Send color data between micro:bits
4. **Create games:** Color-matching challenges
5. **Data logging:** Record color changes over time

**Need more help?** Check:
- README.md for technical details
- EXAMPLE_PROGRAM.md for more code samples
- GitHub Issues for community support
