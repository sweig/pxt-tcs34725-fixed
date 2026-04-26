# Working Example Programs for Your Setup

## Program 1: Display Red Value (Replaces your current program)

This is a corrected version of your program that will show the red color value instead of 0:

```typescript
basic.forever(function () {
    basic.showNumber(TCS34725.red())
    basic.pause(500)
})
```

## Program 2: Display All RGB Values in Sequence

```typescript
basic.forever(function () {
    // Show R on screen, then the red value
    basic.showString("R")
    basic.showNumber(TCS34725.red())
    basic.pause(500)

    // Show G on screen, then the green value
    basic.showString("G")
    basic.showNumber(TCS34725.green())
    basic.pause(500)

    // Show B on screen, then the blue value
    basic.showString("B")
    basic.showNumber(TCS34725.blue())
    basic.pause(500)
})
```

## Program 3: Simple Color Detection (Red/Green/Blue)

```typescript
basic.forever(function () {
    // Check for RED (tolerance = 30 allows for some variation)
    if (TCS34725.isColor(255, 0, 0, 30)) {
        basic.showLeds(`
            . . # . .
            . # . # .
            . # # # .
            . # . # .
            . # . # .
        `)
    }
    // Check for GREEN
    else if (TCS34725.isColor(0, 255, 0, 30)) {
        basic.showLeds(`
            . # # # .
            . # . . .
            . # # . .
            . # . # .
            . # # # .
        `)
    }
    // Check for BLUE
    else if (TCS34725.isColor(0, 0, 255, 30)) {
        basic.showLeds(`
            . # # # .
            . # . # .
            . # # . .
            . # . # .
            . # # # .
        `)
    }
    // No match
    else {
        basic.showIcon(IconNames.No)
    }
    basic.pause(300)
})
```

## Program 4: Serial Monitor Output (Best for debugging)

This program sends color data to your computer via USB. You can view it in the MakeCode Serial Monitor.

```typescript
// Initialize sensor at startup
TCS34725.init()

basic.forever(function () {
    serial.writeLine("===== Color Sensor Reading =====")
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

To view serial output:
1. In MakeCode, click "Show console Device"
2. The serial data will appear in the panel

## Program 5: Button-Triggered Color Reading

Press button A to read and display the color:

```typescript
input.onButtonPressed(Button.A, function () {
    basic.clearScreen()

    // Show the color values
    let red = TCS34725.red()
    let green = TCS34725.green()
    let blue = TCS34725.blue()

    // Display on serial (or you can show on LEDs)
    serial.writeLine("Color detected:")
    serial.writeLine("R=" + red + " G=" + green + " B=" + blue)

    // Quick visual feedback
    basic.showIcon(IconNames.Yes)
    basic.pause(500)
    basic.clearScreen()
})

// Show ready indicator
basic.showIcon(IconNames.Heart)
```

## Why Your Original Program Showed 0

Your original program:
```typescript
basic.forever(function () {
    basic.showNumber(TCS34725.readcolor())  // This function just returned 0
    basic.pause(500)
})
```

The problem was that `readcolor()` in the original library was not implemented - it just returned 0. The new library has proper implementations:

- `TCS34725.red()` - Returns red value 0-255
- `TCS34725.green()` - Returns green value 0-255
- `TCS34725.blue()` - Returns blue value 0-255
- `TCS34725.clear()` - Returns brightness 0-65535
- `TCS34725.lux()` - Returns light level in lux
- `TCS34725.colorTemperature()` - Returns color temp in Kelvin

## Quick Start Checklist

1. ✅ Wire sensor: SDA→Pin20, SCL→Pin19, VCC→3V, GND→GND
2. ✅ Import the fixed extension to MakeCode
3. ✅ Copy one of the example programs above
4. ✅ Download to micro:bit
5. ✅ Point sensor at colored objects (keep 5-10mm away)
6. ✅ See actual color values instead of 0!
