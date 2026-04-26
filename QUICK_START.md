# Quick Start Guide - TCS34725 Color Sensor

## 🔌 Wiring (5 minutes)

```
TCS34725 → micro:bit
VCC/VIN  → 3V
GND      → GND
SDA      → Pin 20
SCL      → Pin 19
```

## 📥 Installation (2 minutes)

1. Go to https://makecode.microbit.org/
2. Click **Extensions**
3. Search: `https://github.com/YOUR_USERNAME/pxt-tcs34725-fixed`
4. Click to add

## ⚡ Your First Program (1 minute)

**Replace your current code with this:**

```javascript
basic.forever(function () {
    basic.showNumber(TCS34725.red())
    basic.pause(500)
})
```

**Point sensor at:**
- ✅ Red object → See 150-255
- ✅ Green object → See 0-100
- ✅ White object → See 200-255

## 🎨 All Available Functions

| Function | Returns | Use For |
|----------|---------|---------|
| `TCS34725.red()` | 0-255 | Red intensity |
| `TCS34725.green()` | 0-255 | Green intensity |
| `TCS34725.blue()` | 0-255 | Blue intensity |
| `TCS34725.clear()` | 0-65535 | Brightness |
| `TCS34725.lux()` | 0-65535 | Light level (lux) |
| `TCS34725.colorTemperature()` | 1000-10000 | Color temp (Kelvin) |
| `TCS34725.rgbColor()` | 0xRRGGBB | Packed RGB |
| `TCS34725.isColor(r,g,b,tol)` | true/false | Match color |
| `TCS34725.init()` | true/false | Initialize |

## 🚀 Popular Examples

### Detect Red/Green/Blue

```javascript
basic.forever(function () {
    if (TCS34725.isColor(255, 0, 0, 40)) {
        basic.showString("R")
    }
    else if (TCS34725.isColor(0, 255, 0, 40)) {
        basic.showString("G")
    }
    else if (TCS34725.isColor(0, 0, 255, 40)) {
        basic.showString("B")
    }
    else {
        basic.showString("?")
    }
    basic.pause(300)
})
```

### Serial Monitor (Debug Mode)

```javascript
basic.forever(function () {
    serial.writeLine("R: " + TCS34725.red())
    serial.writeLine("G: " + TCS34725.green())
    serial.writeLine("B: " + TCS34725.blue())
    serial.writeLine("")
    basic.pause(1000)
})
```

### Which Color is Strongest?

```javascript
basic.forever(function () {
    let r = TCS34725.red()
    let g = TCS34725.green()
    let b = TCS34725.blue()

    if (r > g && r > b) {
        basic.showString("RED")
    } else if (g > r && g > b) {
        basic.showString("GREEN")
    } else if (b > r && b > g) {
        basic.showString("BLUE")
    }
    basic.pause(500)
})
```

## 🔧 Troubleshooting

### Seeing only 0?

1. ✅ Check wiring: SDA→20, SCL→19, VCC→3V, GND→GND
2. ✅ Sensor 5-10mm from object
3. ✅ Make sure you're using **this fixed extension**
4. ✅ Try different colored object

### Values jumping around?

1. ✅ Increase `basic.pause()` to 500ms
2. ✅ Keep sensor steady
3. ✅ Use consistent lighting

### Wrong colors detected?

1. ✅ Increase tolerance: `isColor(r, g, b, 50)`
2. ✅ Use matte surfaces (not shiny)
3. ✅ Test in stable lighting

## 📚 More Help

- **USAGE_MANUAL.md** - Complete guide with tutorials
- **JAVASCRIPT_EXAMPLES.md** - 15 ready-to-use programs
- **README.md** - Technical reference
- **EXAMPLE_PROGRAM.md** - Your specific use case

## ⚡ Why This Works (Your Original Didn't)

**Old library:**
```typescript
function readcolor(): number {
    return 0;  // ❌ Always returned 0!
}
```

**Fixed library:**
```typescript
function red(): number {
    // ✅ Actually reads from sensor!
    return getRGBValue(ColorChannel.Red);
}
```

The old library never connected TypeScript to the C++ sensor code. This fixed version has proper bindings!

---

**Ready to upload to GitHub?** See the main README for instructions! 🚀
