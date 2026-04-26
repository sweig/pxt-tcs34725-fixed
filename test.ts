// Test program for TCS34725 Color Sensor

// Example 1: Simple RGB display
basic.forever(function () {
    basic.showNumber(TCS34725.red())
    basic.pause(500)
    basic.showNumber(TCS34725.green())
    basic.pause(500)
    basic.showNumber(TCS34725.blue())
    basic.pause(500)
})

// Example 2: Serial output (uncomment to use)
/*
basic.forever(function () {
    serial.writeLine("=== Color Reading ===")
    serial.writeLine("R: " + TCS34725.red())
    serial.writeLine("G: " + TCS34725.green())
    serial.writeLine("B: " + TCS34725.blue())
    serial.writeLine("Clear: " + TCS34725.clear())
    serial.writeLine("Lux: " + TCS34725.lux())
    serial.writeLine("")
    basic.pause(1000)
})
*/
