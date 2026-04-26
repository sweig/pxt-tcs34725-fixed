/**
 * MakeCode extension for TCS34725 Color Sensor
 * Fixed implementation with proper C++ bindings
 */

//% color=#3CCBB1 icon="\uf185" weight=100
namespace TCS34725 {

    let initialized = false;

    /**
     * Color channel enumeration
     */
    export enum ColorChannel {
        //% block="red"
        Red = 0,
        //% block="green"
        Green = 1,
        //% block="blue"
        Blue = 2,
        //% block="clear"
        Clear = 3
    }

    /**
     * Initialize the TCS34725 color sensor
     * Must be called before using other functions
     */
    //% blockId=tcs34725_init
    //% block="initialize color sensor"
    //% weight=100
    export function init(): boolean {
        if (!initialized) {
            initialized = begin();
        }
        return initialized;
    }

    /**
     * Read red color value (0-255)
     */
    //% blockId=tcs34725_get_red
    //% block="red value"
    //% weight=90
    export function red(): number {
        if (!initialized) init();
        return getRGBValue(ColorChannel.Red);
    }

    /**
     * Read green color value (0-255)
     */
    //% blockId=tcs34725_get_green
    //% block="green value"
    //% weight=89
    export function green(): number {
        if (!initialized) init();
        return getRGBValue(ColorChannel.Green);
    }

    /**
     * Read blue color value (0-255)
     */
    //% blockId=tcs34725_get_blue
    //% block="blue value"
    //% weight=88
    export function blue(): number {
        if (!initialized) init();
        return getRGBValue(ColorChannel.Blue);
    }

    /**
     * Read clear/brightness value (0-65535)
     */
    //% blockId=tcs34725_get_clear
    //% block="clear/brightness value"
    //% weight=87
    export function clear(): number {
        if (!initialized) init();
        return getRawValue(ColorChannel.Clear);
    }

    /**
     * Calculate color temperature in Kelvin
     */
    //% blockId=tcs34725_color_temp
    //% block="color temperature (K)"
    //% weight=70
    export function colorTemperature(): number {
        if (!initialized) init();
        return getColorTemp();
    }

    /**
     * Calculate illuminance in Lux
     */
    //% blockId=tcs34725_lux
    //% block="light level (lux)"
    //% weight=69
    export function lux(): number {
        if (!initialized) init();
        return getLux();
    }

    /**
     * Get RGB color as a packed number (for LED display)
     * Returns color in format 0xRRGGBB
     */
    //% blockId=tcs34725_rgb_color
    //% block="RGB color value"
    //% weight=80
    export function rgbColor(): number {
        if (!initialized) init();
        let r = getRGBValue(ColorChannel.Red);
        let g = getRGBValue(ColorChannel.Green);
        let b = getRGBValue(ColorChannel.Blue);
        return (r << 16) | (g << 8) | b;
    }

    /**
     * Check if sensor detected a specific color (simple color matching)
     * Returns true if the detected color is close to the specified RGB values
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
        if (!initialized) init();
        let detR = getRGBValue(ColorChannel.Red);
        let detG = getRGBValue(ColorChannel.Green);
        let detB = getRGBValue(ColorChannel.Blue);

        return (Math.abs(detR - r) <= tolerance &&
                Math.abs(detG - g) <= tolerance &&
                Math.abs(detB - b) <= tolerance);
    }

    // C++ shim declarations - these connect to the Adafruit_TCS34725.cpp functions

    /**
     * Initialize sensor hardware (C++ shim)
     */
    //% shim=TCS34725::begin
    function begin(): boolean {
        // Shim implementation - calls C++ Adafruit_TCS34725::begin()
        return false;
    }

    /**
     * Get RGB value for a specific channel (C++ shim)
     */
    //% shim=TCS34725::getRGBValue
    function getRGBValue(channel: ColorChannel): number {
        // Shim implementation - calls C++ to get normalized RGB (0-255)
        return 0;
    }

    /**
     * Get raw value for a specific channel (C++ shim)
     */
    //% shim=TCS34725::getRawValue
    function getRawValue(channel: ColorChannel): number {
        // Shim implementation - calls C++ to get raw 16-bit value
        return 0;
    }

    /**
     * Get color temperature (C++ shim)
     */
    //% shim=TCS34725::getColorTemp
    function getColorTemp(): number {
        // Shim implementation - calls C++ calculateColorTemperature()
        return 0;
    }

    /**
     * Get lux value (C++ shim)
     */
    //% shim=TCS34725::getLux
    function getLux(): number {
        // Shim implementation - calls C++ calculateLux()
        return 0;
    }
}
