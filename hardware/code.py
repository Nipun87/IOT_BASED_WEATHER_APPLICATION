import network
import urequests
import ujson
import machine
import time
import dht

# Wi-Fi Credentials
SSID = "Hello"
PASSWORD = "123456789"

# Firebase Configuration
FIREBASE_URL = "https://the-weather-display-default-rtdb.firebaseio.com/sensorData.json"

# Connect to Wi-Fi
def connect_wifi():
    sta_if = network.WLAN(network.STA_IF)
    if not sta_if.isconnected():
        print("Connecting to WiFi...")
        sta_if.active(True)
        sta_if.connect(SSID, PASSWORD)
        while not sta_if.isconnected():
            pass
    print("Connected to WiFi, IP:", sta_if.ifconfig()[0])

# Initialize Sensors
ldr = machine.ADC(machine.Pin(34))
ldr.atten(machine.ADC.ATTN_11DB)  # Configure ADC range

dht11 = machine.Pin(4, machine.Pin.IN)
dht = dht.DHT11(dht11)

rain_sensor = machine.Pin(5, machine.Pin.IN)

def read_sensors():
    dht.measure()
    temperature = dht.temperature()
    humidity = dht.humidity()
    rain_factor = not rain_sensor.value()
    ldr_value = ldr.read()
    light_intensity = 100-int((ldr_value / 4095) * 100)  # Normalize to 100
    
    return {
        "Temperature": temperature,
        "Humidity": humidity,
        "Rain_Factor": rain_factor,
        "Light_Intensity": light_intensity
    }

def send_data():
    sensor_data = read_sensors()
    headers = {"Content-Type": "application/json"}
    
    data = ujson.dumps({"fields": {
        "Temperature": {"integerValue": int(sensor_data["Temperature"])},
        "Humidity": {"integerValue": int(sensor_data["Humidity"])},
        "Rain_Factor": {"booleanValue": bool(sensor_data["Rain_Factor"])},
        "Light_Intensity": {"integerValue": int(sensor_data["Light_Intensity"])}
    }})
    print(data)
    
    try:
        response = urequests.post(FIREBASE_URL, data=data, headers=headers)
        print("Data Sent:", response.text)
        response.close()
    except Exception as e:
        print("Error:", e)

connect_wifi()
while True:
    send_data()
    time.sleep(1)
