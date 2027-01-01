# Render speed test: 30 seconds, 1920x1080, 30 fps

Picture only, no sound. The timing file has no words in it.

## Run it

    sudo apt-get update && sudo apt-get install -y ffmpeg   # if ffmpeg is missing
    npm ci
    time WORKERS=2 node engine/render.js film video

Result: `film/out/picture.mp4`, 900 frames, 30.0 s.

- `WORKERS=2` is what the laptop uses, so this is the fair comparison. Delete `film/out` and run again with `WORKERS=4` to see what a 4-core machine can do.
- Each worker needs about 0.9 GB of memory.
- The command prints the minutes left and, at the end, the total seconds. If it stops, the same command goes on from the finished pieces.

## Settings (already the default, same as the laptop)

- 1920x1080, 30 fps, every frame drawn
- H.264 (libx264), preset `faster`, CRF 16, yuv420p, bt709, 1 encoder thread per worker

## Versions on the laptop

- Ubuntu 26.04.1 (WSL2), Node 22.22.1, ffmpeg 8.0.1, @napi-rs/canvas 1.2.1
- Intel Core i5-6200U, 2 cores / 4 threads, 3.8 GB memory for Linux

## What is in it

The first 30 seconds of the film (0:00 to 0:30): one busy street scene, shots 1.1 to 1.14 (1.14 is cut short at 30.0 s). Street shots are among the slower ones of the film.

## Times on the laptop, 2 workers at the same time

Each worker draws five shots in a row. Start-up is included in the first shot of a run.

| Shot | Frames | Seconds |
|---|---|---|
| 1.1 (run A starts) | 112 | 326 |
| 1.2 | 49 | 136 |
| 1.3 | 54 | 172 |
| 1.4 | 38 | 88 |
| 1.5 | 59 | 209 |
| 1.6 (run B starts) | 71 | 179 |
| 1.7 | 60 | 188 |
| 1.8 | 82 | 253 |
| 1.9 | 108 | 309 |
| 1.10 | 113 | 272 |
| 1.11 (run C starts) | 25 | 107 |
| 1.12 | 39 | 58 |
| 1.13 | 70 | 136 |
| 1.14, first 20 frames only | 20 | about 44 |

- Sum: 900 frames, about 2,480 worker seconds, 2.75 s per frame per worker.
- **Laptop time for these 30 seconds with 2 workers: about 20 to 21 minutes.** All shots up to 1.13 (29.3 s of film) were finished 20.6 minutes after the start.
- The laptop was doing a few small other jobs during this time, so it can be a little faster than this when left alone.
- Whole film: 27,597 frames.
