---
title_en: Counting vehicles from a video
title_fr: Compter les véhicules dans une vidéo
url: /work/vehicle-counting
---
# Vehicle counting (personal project, 2024)
A small Python tool that counts vehicles in a video, by type. You draw a line across the road and it counts what drives over it. Built with Python, YOLOv8, OpenCV and cvzone.
How: a black and white mask keeps only the part of the road to count. YOLOv8 finds cars, motorbikes, buses and trucks in every frame, with no extra training. A tracker gives each vehicle a number. A vehicle counts once, when its box crosses the line. At the end, the tool draws the split between types of vehicle.
The trap is counting twice: a car stays on the line for many frames, so the tool remembers the numbers it has counted. If the tracker loses a car behind a truck and gives it a new number on the line, that car counts twice, so the place of the line matters.
Limit: the result has not been compared with a count by hand yet.
Code: https://github.com/amine-kissai/vehicle_count  LinkedIn post: https://lnkd.in/p/eEn64AF8
