# MakeCode JavaScript Examples for TCS34725

This file contains complete, ready-to-use JavaScript programs for the TCS34725 color sensor. All examples are written in **MakeCode JavaScript** format (not Python).

## How to Use These Examples

1. Open https://makecode.microbit.org/
2. Create a new project or open existing one
3. Click **JavaScript** at the top (switch from Blocks view)
4. **Delete all existing code**
5. **Copy and paste** one of the complete examples below
6. Click **Download** to transfer to your micro:bit

---

## Example 1: Basic RGB Display (Replacing Your Original Program)

**What it does:** Continuously displays the red color value on the micro:bit screen.

**This replaces your original program that showed 0!**

```javascript
basic.forever(function () {
    // Read red color value (0-255)
    basic.showNumber(TCS34725.red())

    // Wait 500 milliseconds
    basic.pause(500)
})
```

**Try it with:**
- Red paper/card → Should show 150-255
- Green paper → Should show 0-100
- Blue paper → Should show 0-100
- White paper → Should show 200-255

---

## Example 2: Display All Three RGB Values in Sequence

**What it does:** Shows R, then red value, then G, then green value, then B, then blue value.

```javascript
basic.forever(function () {
    // Show label and red value
    basic.showString("R")
    basic.showNumber(TCS34725.red())
    basic.pause(500)

    // Show label and green value
    basic.showString("G")
    basic.showNumber(TCS34725.green())
    basic.pause(500)

    // Show label and blue value
    basic.showString("B")
    basic.showNumber(TCS34725.blue())
    basic.pause(500)
})
```

---

## Example 3: Serial Monitor Output (Best for Debugging)

**What it does:** Sends detailed color data to your computer via USB.

```javascript
// Run once at startup
TCS34725.init()
basic.showIcon(IconNames.Heart)

// Main loop
basic.forever(function () {
    serial.writeLine("============================")
    serial.writeLine("TCS34725 Color Sensor")
    serial.writeLine("============================")
    serial.writeLine("Red:        " + TCS34725.red())
    serial.writeLine("Green:      " + TCS34725.green())
    serial.writeLine("Blue:       " + TCS34725.blue())
    serial.writeLine("Clear:      " + TCS34725.clear())
    serial.writeLine("Lux:        " + TCS34725.lux())
    serial.writeLine("Color Temp: " + TCS34725.colorTemperature() + "K")
    serial.writeLine("")

    basic.pause(1000)
})
```

**To view the output:**
1. In MakeCode, click **"Show console Device"** at bottom
2. The serial data will appear in the panel
3. Point sensor at different colored objects

---

## Example 4: Simple Color Detection (Red/Green/Blue)

**What it does:** Detects red, green, or blue objects and displays the color letter.

```javascript
basic.forever(function () {
    // Check if object is RED
    if (TCS34725.isColor(255, 0, 0, 40)) {
        basic.showString("R")
    }
    // Check if object is GREEN
    else if (TCS34725.isColor(0, 255, 0, 40)) {
        basic.showString("G")
    }
    // Check if object is BLUE
    else if (TCS34725.isColor(0, 0, 255, 40)) {
        basic.showString("B")
    }
    // No match - show question mark
    else {
        basic.showString("?")
    }

    basic.pause(300)
})
```

**Parameters explained:**
- `255, 0, 0` = Pure red (R=255, G=0, B=0)
- `0, 255, 0` = Pure green (R=0, G=255, B=0)
- `0, 0, 255` = Pure blue (R=0, G=0, B=255)
- `40` = Tolerance (higher = more lenient matching)

---

## Example 5: Advanced Color Detection with More Colors

**What it does:** Detects red, green, blue, yellow, white, and black.

```javascript
basic.forever(function () {
    let r = TCS34725.red()
    let g = TCS34725.green()
    let b = TCS34725.blue()
    let brightness = TCS34725.clear()

    // Check for BLACK (very low brightness)
    if (brightness < 500) {
        basic.showIcon(IconNames.SmallSquare)
    }
    // Check for WHITE (all colors high)
    else if (r > 200 && g > 200 && b > 200) {
        basic.showIcon(IconNames.Square)
    }
    // Check for RED
    else if (TCS34725.isColor(255, 0, 0, 50)) {
        basic.showLeds(`
            . # # # .
            . # . # .
            . # # . .
            . # . # .
            . # . # .
        `)
    }
    // Check for GREEN
    else if (TCS34725.isColor(0, 255, 0, 50)) {
        basic.showLeds(`
            . # # # .
            . # . . .
            . # # . .
            . # . # .
            . # # # .
        `)
    }
    // Check for BLUE
    else if (TCS34725.isColor(0, 0, 255, 50)) {
        basic.showLeds(`
            . # # # .
            . # . # .
            . # # . .
            . # . # .
            . # # # .
        `)
    }
    // Check for YELLOW (red + green)
    else if (TCS34725.isColor(255, 255, 0, 50)) {
        basic.showLeds(`
            . # . # .
            . # . # .
            . . # . .
            . . # . .
            . . # . .
        `)
    }
    // Unknown color
    else {
        basic.showIcon(IconNames.No)
    }

    basic.pause(300)
})
```

---

## Example 6: Button-Triggered Color Reading

**What it does:** Press button A to read and save the color. Shows color info on screen.

```javascript
let savedRed = 0
let savedGreen = 0
let savedBlue = 0

// Show ready indicator
basic.showIcon(IconNames.Heart)

// Button A: Read and save color
input.onButtonPressed(Button.A, function () {
    basic.clearScreen()

    // Read color values
    savedRed = TCS34725.red()
    savedGreen = TCS34725.green()
    savedBlue = TCS34725.blue()

    // Show on serial monitor
    serial.writeLine("Color Captured!")
    serial.writeLine("R=" + savedRed + " G=" + savedGreen + " B=" + savedBlue)

    // Visual feedback
    basic.showIcon(IconNames.Yes)
    basic.pause(1000)
    basic.showIcon(IconNames.Heart)
})

// Button B: Display saved color values
input.onButtonPressed(Button.B, function () {
    if (savedRed === 0 && savedGreen === 0 && savedBlue === 0) {
        basic.showString("NO DATA")
    } else {
        basic.showString("R")
        basic.showNumber(savedRed)
        basic.showString("G")
        basic.showNumber(savedGreen)
        basic.showString("B")
        basic.showNumber(savedBlue)
    }

    basic.showIcon(IconNames.Heart)
})
```

**How to use:**
1. Point sensor at an object
2. Press button A to capture the color
3. Press button B to view the saved color values

---

## Example 7: Light Level Monitor

**What it does:** Categorizes environment as DARK, DIM, NORMAL, or BRIGHT.

```javascript
basic.forever(function () {
    let lightLevel = TCS34725.lux()

    if (lightLevel < 10) {
        basic.showString("DARK")
        basic.showNumber(lightLevel)
    } else if (lightLevel < 100) {
        basic.showString("DIM")
        basic.showNumber(lightLevel)
    } else if (lightLevel < 500) {
        basic.showString("NORMAL")
        basic.showNumber(lightLevel)
    } else {
        basic.showString("BRIGHT")
        basic.showNumber(lightLevel)
    }

    basic.pause(2000)
})
```

---

## Example 8: Color Temperature Detector

**What it does:** Identifies if light is warm (incandescent), neutral, or cool (LED/daylight).

```javascript
basic.forever(function () {
    let temp = TCS34725.colorTemperature()

    serial.writeLine("Color Temperature: " + temp + "K")

    if (temp < 3500) {
        // Warm white (like old incandescent bulbs)
        basic.showString("WARM")
        basic.showIcon(IconNames.Heart)
    } else if (temp < 5500) {
        // Neutral white
        basic.showString("NEUTRAL")
        basic.showIcon(IconNames.Square)
    } else {
        // Cool white (like LED daylight)
        basic.showString("COOL")
        basic.showIcon(IconNames.Diamond)
    }

    basic.pause(2000)
})
```

**Test it with:**
- Incandescent bulb → Should show "WARM" (2700-3000K)
- Daylight through window → Should show "COOL" (5000-6500K)
- LED bulb → Varies, usually "NEUTRAL" or "COOL"

---

## Example 9: NeoPixel Color Mirror

**What it does:** Copies the detected color to a NeoPixel LED strip.

**Note:** Requires the NeoPixel extension to be added.

```javascript
// Create NeoPixel strip (8 LEDs on Pin 0)
let strip = neopixel.create(DigitalPin.P0, 8, NeoPixelMode.RGB)

// Startup animation
strip.showRainbow(1, 360)
basic.pause(1000)

// Main loop
basic.forever(function () {
    // Get RGB color as packed number
    let color = TCS34725.rgbColor()

    // Display on all NeoPixels
    strip.showColor(color)

    // Also show on serial
    serial.writeLine("Color: 0x" + convertToText(color))

    basic.pause(100)
})
```

**What happens:**
- Point sensor at red object → NeoPixels turn red
- Point at green object → NeoPixels turn green
- Point at blue object → NeoPixels turn blue

---

## Example 10: Color Matching Game

**What it does:** Shows a target color, player must find matching object.

```javascript
let targetRed = 0
let targetGreen = 0
let targetBlue = 0
let score = 0

// Function to generate random target color
function newTarget() {
    // Generate random RGB values
    targetRed = randint(0, 255)
    targetGreen = randint(0, 255)
    targetBlue = randint(0, 255)

    // Show target color info
    serial.writeLine("=== NEW TARGET ===")
    serial.writeLine("Find: R=" + targetRed + " G=" + targetGreen + " B=" + targetBlue)

    basic.showString("GO")
}

// Start game
newTarget()

// Button A: Check if color matches
input.onButtonPressed(Button.A, function () {
    if (TCS34725.isColor(targetRed, targetGreen, targetBlue, 40)) {
        // Match found!
        score += 1
        basic.showIcon(IconNames.Yes)
        serial.writeLine("MATCH! Score: " + score)
        basic.pause(1000)

        // New target
        newTarget()
    } else {
        // No match
        basic.showIcon(IconNames.No)
        basic.pause(500)
        basic.clearScreen()
    }
})

// Button B: Show score
input.onButtonPressed(Button.B, function () {
    basic.showString("Score:")
    basic.showNumber(score)
    basic.pause(1000)
    basic.clearScreen()
})
```

---

## Example 11: Dominant Color Detector

**What it does:** Determines which color channel (R, G, or B) is strongest.

```javascript
basic.forever(function () {
    let r = TCS34725.red()
    let g = TCS34725.green()
    let b = TCS34725.blue()

    serial.writeLine("R=" + r + " G=" + g + " B=" + b)

    // Find which color is dominant
    if (r > g && r > b) {
        // Red is strongest
        basic.showString("RED")
        serial.writeLine("Dominant: RED")
    } else if (g > r && g > b) {
        // Green is strongest
        basic.showString("GREEN")
        serial.writeLine("Dominant: GREEN")
    } else if (b > r && b > g) {
        // Blue is strongest
        basic.showString("BLUE")
        serial.writeLine("Dominant: BLUE")
    } else {
        // Colors are similar (gray/white/black)
        basic.showString("NEUTRAL")
        serial.writeLine("Dominant: NEUTRAL")
    }

    basic.pause(1000)
})
```

---

## Example 12: Color Data Logger

**What it does:** Logs color readings every 5 seconds with timestamps.

```javascript
let readingCount = 0

// Startup
basic.showString("LOGGER")
serial.writeLine("===== COLOR DATA LOGGER =====")
serial.writeLine("Logging started...")
serial.writeLine("")

basic.forever(function () {
    readingCount += 1

    serial.writeLine("--- Reading #" + readingCount + " ---")
    serial.writeLine("Time: " + input.runningTime() + "ms")
    serial.writeLine("Red:   " + TCS34725.red())
    serial.writeLine("Green: " + TCS34725.green())
    serial.writeLine("Blue:  " + TCS34725.blue())
    serial.writeLine("Lux:   " + TCS34725.lux())
    serial.writeLine("")

    // Show reading count on display
    basic.showNumber(readingCount)

    // Wait 5 seconds between readings
    basic.pause(5000)
})
```

**Use this for:**
- Monitoring color changes over time
- Recording data for science experiments
- Tracking light level throughout the day

---

## Example 13: Color Calibration Helper

**What it does:** Helps you find the exact RGB values for objects you want to detect.

```javascript
// Press A to calibrate RED object
input.onButtonPressed(Button.A, function () {
    basic.showString("CAL R")

    let r = TCS34725.red()
    let g = TCS34725.green()
    let b = TCS34725.blue()

    serial.writeLine("===== RED OBJECT CALIBRATION =====")
    serial.writeLine("Use these values in isColor():")
    serial.writeLine("TCS34725.isColor(" + r + ", " + g + ", " + b + ", 30)")
    serial.writeLine("")

    basic.showIcon(IconNames.Yes)
    basic.pause(1000)
    basic.clearScreen()
})

// Press B to calibrate GREEN object
input.onButtonPressed(Button.B, function () {
    basic.showString("CAL G")

    let r = TCS34725.red()
    let g = TCS34725.green()
    let b = TCS34725.blue()

    serial.writeLine("===== GREEN OBJECT CALIBRATION =====")
    serial.writeLine("Use these values in isColor():")
    serial.writeLine("TCS34725.isColor(" + r + ", " + g + ", " + b + ", 30)")
    serial.writeLine("")

    basic.showIcon(IconNames.Yes)
    basic.pause(1000)
    basic.clearScreen()
})

// Press A+B to calibrate BLUE object
input.onButtonPressed(Button.AB, function () {
    basic.showString("CAL B")

    let r = TCS34725.red()
    let g = TCS34725.green()
    let b = TCS34725.blue()

    serial.writeLine("===== BLUE OBJECT CALIBRATION =====")
    serial.writeLine("Use these values in isColor():")
    serial.writeLine("TCS34725.isColor(" + r + ", " + g + ", " + b + ", 30)")
    serial.writeLine("")

    basic.showIcon(IconNames.Yes)
    basic.pause(1000)
    basic.clearScreen()
})

// Show instructions
basic.showString("READY")
serial.writeLine("Calibration Helper Ready")
serial.writeLine("A = Calibrate RED object")
serial.writeLine("B = Calibrate GREEN object")
serial.writeLine("A+B = Calibrate BLUE object")
```

**How to use:**
1. Point sensor at your red object
2. Press button A
3. Check serial monitor for exact RGB values
4. Use those values in your `isColor()` function

---

## Example 14: Traffic Light Simulator Response

**What it does:** Responds differently to red, yellow, and green like a traffic light.

```javascript
basic.forever(function () {
    // RED light detected - STOP
    if (TCS34725.isColor(255, 0, 0, 40)) {
        basic.showIcon(IconNames.No)
        serial.writeLine("RED - STOP!")
        music.playTone(262, 200)
        basic.pause(500)
    }
    // YELLOW light detected - CAUTION
    else if (TCS34725.isColor(255, 200, 0, 50)) {
        basic.showIcon(IconNames.Diamond)
        serial.writeLine("YELLOW - CAUTION!")
        music.playTone(392, 200)
        basic.pause(500)
    }
    // GREEN light detected - GO
    else if (TCS34725.isColor(0, 255, 0, 40)) {
        basic.showIcon(IconNames.Yes)
        serial.writeLine("GREEN - GO!")
        music.playTone(523, 200)
        basic.pause(500)
    }
    else {
        basic.clearScreen()
    }

    basic.pause(200)
})
```

---

## Example 15: Compare Two Colors

**What it does:** Saves reference color with button A, then compares new colors against it.

```javascript
let refRed = 0
let refGreen = 0
let refBlue = 0
let hasReference = false

// Button A: Save reference color
input.onButtonPressed(Button.A, function () {
    refRed = TCS34725.red()
    refGreen = TCS34725.green()
    refBlue = TCS34725.blue()
    hasReference = true

    serial.writeLine("Reference saved: R=" + refRed + " G=" + refGreen + " B=" + refBlue)
    basic.showIcon(IconNames.Yes)
    basic.pause(1000)
    basic.clearScreen()
})

// Main loop: Compare current color to reference
basic.forever(function () {
    if (!hasReference) {
        basic.showString("PRESS A")
        basic.pause(2000)
        return
    }

    // Check if current color matches reference
    if (TCS34725.isColor(refRed, refGreen, refBlue, 30)) {
        basic.showIcon(IconNames.Heart)
        serial.writeLine("MATCH!")
    } else {
        basic.showIcon(IconNames.No)
        serial.writeLine("Different color")
    }

    basic.pause(500)
})
```

---

## Tips for Writing Your Own Programs

### 1. Always Store Values in Variables

```javascript
// GOOD - Read once, use multiple times
let r = TCS34725.red()
let g = TCS34725.green()
let b = TCS34725.blue()

if (r > 200) { }
if (r > 150) { }

// BAD - Reads sensor multiple times (slower)
if (TCS34725.red() > 200) { }
if (TCS34725.red() > 150) { }
```

### 2. Use Appropriate Delays

```javascript
// Too fast - values will jump around
basic.pause(10)

// Good for most applications
basic.pause(100)  // to basic.pause(500)

// Good for slow monitoring
basic.pause(1000)  // 1 second
```

### 3. Add Serial Output for Debugging

```javascript
// Always helpful during development
serial.writeLine("R=" + r + " G=" + g + " B=" + b)
```

### 4. Check Sensor Initialization

```javascript
// Good practice at startup
if (TCS34725.init()) {
    basic.showIcon(IconNames.Yes)
} else {
    basic.showIcon(IconNames.No)
    // Stop program if sensor not found
    control.waitMicros(0)
}
```

---

## Where to Go Next

1. **Combine examples:** Mix color detection with NeoPixels, servos, motors
2. **Add radio:** Send color data between multiple micro:bits
3. **Create projects:** Color sorter, line follower, art tool
4. **Experiment:** Try different tolerance values, lighting conditions

**Happy Coding!** 🎨
