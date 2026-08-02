#include "config.h"
#include "utils.h"
#include "lcd.h"
#include "filesystem.h"
#include "rfid.h"
#include "webserver.h"
#include "ifttt.h"

void setup()
{
    Serial.begin(115200);

    initLCD();
    initSPIFFS();
    initRFID();
    connectWiFi();
    initWebServer();
}

void loop()
{
    server.handleClient();

    static unsigned long lastRFID = 0;

    if (millis() - lastRFID > 120)
    {
        lastRFID = millis();
        rfidLoop();
        maybeExpireCtx();
    }
}