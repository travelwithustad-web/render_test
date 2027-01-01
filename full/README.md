# Full film render, 15:19.9, 1920x1080, 30 fps

27,597 frames, 456 shots in 12 parts. The film's words are not in here: the timing file holds only mouth shapes.

Unpack both zips in the same place; together they make the folder `render-full`.

## Setup on every machine

    npm ci                # Node 22; ffmpeg must be installed

## Divide the work

    SHARD=3/10 WORKERS=2 node engine/render.js film video

- `SHARD=3/10` means machine 3 of 10. Any number of machines works. Each one gets every tenth block of five pieces, so easy and hard scenes are mixed evenly.
- The finished pieces are `film/out/cache/*.mp4`. Keep only names that end in `.mp4` and not in `.tmp.mp4`.
- `WORKERS` is how many pieces are drawn at once, about 0.9 GB of memory each.
- If a machine stops, the same command goes on from its finished pieces.

## Join

1. Put the `film/out/cache/*.mp4` files of all machines into one `film/out/cache` folder, next to an unchanged copy of this package. Do not change any file: the names of the pieces are made from the code.
2. Run `node engine/render.js film video` without SHARD. It must say `0 to render`. It joins everything into `film/out/picture.mp4` in seconds. If it says more than 0, a piece is missing and it draws just that one.
3. Add the finished sound (voice, effects and music, already mixed and levelled):

       ffmpeg -i film/out/picture.mp4 -i sound.m4a -map 0:v -map 1:a -c copy -movflags +faststart final.mp4

   Check: 27,597 frames, 919.9 s.

## Settings (already the default, same as the laptop)

H.264 (libx264), preset `faster`, CRF 16, yuv420p, bt709, 1 encoder thread per worker.
Laptop versions: Ubuntu 26.04.1, Node 22.22.1, ffmpeg 8.0.1, @napi-rs/canvas 1.2.1.

19 frames from all over the film were drawn with this package and with the original: all 19 were identical.
