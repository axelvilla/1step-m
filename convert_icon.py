from PIL import Image
import os

img = Image.open('public/images/1step-nobg.png')
# Resize to standard icon sizes
img.save('src/app/favicon.ico', format='ICO', sizes=[(32, 32)])
print("Converted to src/app/favicon.ico")
