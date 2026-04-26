/**
 * TCS34725 Color Sensor - Pure TypeScript Implementation
 * Uses I2C communication directly
 */

//% color=#3CCBB1 icon="\uf185" weight=100
namespace TCS34725 {

    // TCS34725 I2C address
    const TCS34725_ADDRESS = 0x29

    // Command register
    const TCS34725_COMMAND_BIT = 0x80

    // Registers
    const TCS34725_ENABLE = 0x00
    const TCS34725_ATIME = 0x01
    const TCS34725_CONTROL = 0x0F
    const TCS34725_ID = 0x12
    const TCS34725_CDATAL = 0x14
    const TCS34725_RDATAL = 0x16
    const TCS34725_GDATAL = 0x18
    const TCS34725_BDATAL = 0x1A

    // Enable register values
    const TCS34725_ENABLE_PON = 0x01
    const TCS34725_ENABLE_AEN = 0x02

    let initialized = false

    /**
     * Write a byte to a register
     */
    function write8(reg: number, value: number): void {
        let buf = pins.createBuffer(2)
        buf[0] = TCS34725_COMMAND_BIT | reg
        buf[1] = value
        pins.i2cWriteBuffer(TCS34725_ADDRESS, buf)
    }

    /**
     * Read a byte from a register
     */
    function read8(reg: number): number {
        pins.i2cWriteNumber(TCS34725_ADDRESS, TCS34725_COMMAND_BIT | reg, NumberFormat.UInt8BE)
        return pins.i2cReadNumber(TCS34725_ADDRESS, NumberFormat.UInt8BE)
    }

    /**
     * Read 16-bit value from a register
     */
    function read16(reg: number): number {
        pins.i2cWriteNumber(TCS34725_ADDRESS, TCS34725_COMMAND_BIT | reg, NumberFormat.UInt8BE)
        return pins.i2cReadNumber(TCS34725_ADDRESS, NumberFormat.UInt16LE)
    }

    /**
     * Initialize the sensor
     */
    function initSensor(): void {
        if (initialized) return

        // Check if sensor is connected by reading ID
        let id = read8(TCS34725_ID)
        if (id != 0x44 && id != 0x4D) {
            // Sensor not found, but continue anyway
        }

        // Power on
        write8(TCS34725_ENABLE, TCS34725_ENABLE_PON)
        basic.pause(3)

        // Enable ADC
        write8(TCS34725_ENABLE, TCS34725_ENABLE_PON | TCS34725_ENABLE_AEN)

        // Set integration time (154ms)
        write8(TCS34725_ATIME, 0xC0)

        // Set gain (4x)
        write8(TCS34725_CONTROL, 0x01)

        basic.pause(154)
        initialized = true
    }

    /**
     * Read raw RGBC data
     */
    function getRawData(): number[] {
        initSensor()

        let c = read16(TCS34725_CDATAL)
        let r = read16(TCS34725_RDATAL)
        let g = read16(TCS34725_GDATAL)
        let b = read16(TCS34725_BDATAL)

        return [r, g, b, c]
    }

    /**
     * Initialize the TCS34725 color sensor
     */
    //% blockId=tcs34725_init
    //% block="initialize color sensor"
    //% weight=100
    export function init(): boolean {
        initSensor()
        return initialized
    }

    /**
     * Read red color value (0-255)
     */
    //% blockId=tcs34725_get_red
    //% block="red value"
    //% weight=90
    export function red(): number {
        let data = getRawData()
        if (data[3] == 0) return 0
        return Math.round(Math.clamp(0, 255, data[0] * 255 / data[3]))
    }

    /**
     * Read green color value (0-255)
     */
    //% blockId=tcs34725_get_green
    //% block="green value"
    //% weight=89
    export function green(): number {
        let data = getRawData()
        if (data[3] == 0) return 0
        return Math.round(Math.clamp(0, 255, data[1] * 255 / data[3]))
    }

    /**
     * Read blue color value (0-255)
     */
    //% blockId=tcs34725_get_blue
    //% block="blue value"
    //% weight=88
    export function blue(): number {
        let data = getRawData()
        if (data[3] == 0) return 0
        return Math.round(Math.clamp(0, 255, data[2] * 255 / data[3]))
    }

    /**
     * Read clear/brightness value (0-65535)
     */
    //% blockId=tcs34725_get_clear
    //% block="clear/brightness value"
    //% weight=87
    export function clear(): number {
        let data = getRawData()
        return data[3]
    }

    /**
     * Get RGB color as a packed number (for LED display)
     */
    //% blockId=tcs34725_rgb_color
    //% block="RGB color value"
    //% weight=80
    export function rgbColor(): number {
        let r = red()
        let g = green()
        let b = blue()
        return (r << 16) | (g << 8) | b
    }

    /**
     * Check if sensor detected a specific color
     */
    //% blockId=tcs34725_is_color
    //% block="is color R %r G %g B %b (tolerance %tolerance)"
    //% r.min=0 r.max=255
    //% g.min=0 g.max=255
    //% b.min=0 b.max=255
    //% tolerance.min=0 tolerance.max=100
    //% tolerance.defl=20
    //% weight=60
    export function isColor(r: number, g: number, b: number, tolerance: number = 20): boolean {
        let detR = red()
        let detG = green()
        let detB = blue()

        return (Math.abs(detR - r) <= tolerance &&
                Math.abs(detG - g) <= tolerance &&
                Math.abs(detB - b) <= tolerance)
    }
}
