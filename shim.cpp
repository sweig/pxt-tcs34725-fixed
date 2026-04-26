/**
 * C++ shim implementation for TCS34725 MakeCode extension
 * Connects TypeScript blocks to Adafruit_TCS34725 C++ driver
 */

#include "pxt.h"
#include "Adafruit_TCS34725.h"

using namespace pxt;

// Global sensor instance
static Adafruit_TCS34725 *tcs = nullptr;

namespace TCS34725 {

    /**
     * Initialize the TCS34725 sensor
     * @return true if initialization successful, false otherwise
     */
    //%
    bool begin() {
        if (tcs == nullptr) {
            // Create sensor with integration time 50ms and gain 4x (good defaults)
            tcs = new Adafruit_TCS34725(TCS34725_INTEGRATIONTIME_50MS, TCS34725_GAIN_4X);
        }

        if (tcs->begin()) {
            return true;
        }
        return false;
    }

    /**
     * Get normalized RGB value (0-255) for a specific channel
     * @param channel 0=Red, 1=Green, 2=Blue, 3=Clear
     * @return Color value 0-255
     */
    //%
    int getRGBValue(int channel) {
        if (tcs == nullptr) {
            return 0;
        }

        uint16_t r, g, b, c;
        tcs->getRawData(&r, &g, &b, &c);

        // Normalize to 0-255 range
        uint8_t red, green, blue;

        if (c == 0) {
            // Avoid division by zero
            red = green = blue = 0;
        } else {
            // Normalize using clear channel
            red = (uint8_t)((float)r / (float)c * 255.0);
            green = (uint8_t)((float)g / (float)c * 255.0);
            blue = (uint8_t)((float)b / (float)c * 255.0);
        }

        switch (channel) {
            case 0: return red;
            case 1: return green;
            case 2: return blue;
            case 3: return (c > 255) ? 255 : c; // Return scaled clear
            default: return 0;
        }
    }

    /**
     * Get raw sensor value for a specific channel
     * @param channel 0=Red, 1=Green, 2=Blue, 3=Clear
     * @return Raw sensor value 0-65535
     */
    //%
    int getRawValue(int channel) {
        if (tcs == nullptr) {
            return 0;
        }

        uint16_t r, g, b, c;
        tcs->getRawData(&r, &g, &b, &c);

        switch (channel) {
            case 0: return r;
            case 1: return g;
            case 2: return b;
            case 3: return c;
            default: return 0;
        }
    }

    /**
     * Calculate color temperature in Kelvin
     * @return Color temperature value
     */
    //%
    int getColorTemp() {
        if (tcs == nullptr) {
            return 0;
        }

        uint16_t r, g, b, c;
        tcs->getRawData(&r, &g, &b, &c);

        return tcs->calculateColorTemperature(r, g, b);
    }

    /**
     * Calculate illuminance in lux
     * @return Lux value
     */
    //%
    int getLux() {
        if (tcs == nullptr) {
            return 0;
        }

        uint16_t r, g, b, c;
        tcs->getRawData(&r, &g, &b, &c);

        return tcs->calculateLux(r, g, b);
    }
}
