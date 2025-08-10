import pandas as pd
import random
from datetime import datetime, timedelta

# Sample product names
product_names = [
    "LED Monitor", "Wireless Mouse", "Mechanical Keyboard", "Laptop Stand", "USB-C Hub",
    "External Hard Drive", "Bluetooth Speaker", "Smartphone Case", "Power Bank", "Webcam",
    "Office Chair", "Desk Lamp", "Ethernet Cable", "HDMI Adapter", "Portable Projector",
    "Smartwatch", "Tablet", "Graphics Tablet", "Gaming Mousepad", "Noise Cancelling Headphones",
    "Mini Fridge", "Label Printer", "Barcode Scanner", "Network Switch", "Flash Drive",
    "Laptop Backpack", "Wireless Charger", "Surge Protector", "Smart Lock", "Security Camera"
]

# Generate random data
data = []
for i in range(30):
    sku = f"SKU{1000 + i}"
    product_name = product_names[i]
    quantity = random.randint(1, 100)
    last_scanned = datetime.now() - timedelta(days=random.randint(0, 30))
    status = random.choice(["IN", "OUT"])
    data.append([sku, product_name, quantity, last_scanned.strftime("%Y-%m-%d %H:%M:%S"), status])

# Create DataFrame
df = pd.DataFrame(data, columns=["SKU", "Product Name", "Quantity", "Last Scanned", "In/Out"])

# Save to CSV
file_path = "dataset/inventory_data.csv"
df.to_csv(file_path, index=False)
