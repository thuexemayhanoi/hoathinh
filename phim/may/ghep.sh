#!/usr/bin/env bash
# Ghép các khúc hình với âm thanh, phụ đề, ảnh bìa, SEO rồi đo máy: bash phim/may/ghep.sh H06 thu-muc-khuc thu-muc-ra
set -euo pipefail;cd "$(dirname "$0")/../..";MA=$1;K=$(realpath "$2");mkdir -p "$3";R=$(realpath "$3")
ls "$K"/khuc-*.mp4 | sort | sed "s/.*/file '&'/" > "$K/ds.txt"
python3 phim/may/am.py "$MA" "$K/am.wav" "$K/am.json"
ffmpeg -y -loglevel error -f concat -safe 0 -i "$K/ds.txt" -i "$K/am.wav" -map 0:v -map 1:a -c:v libx264 -preset slow -crf 18 -maxrate 14M -bufsize 28M -profile:v high -pix_fmt yuv420p -r 30 -g 60 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 256k -ar 48000 -movflags +faststart "$R/$MA.mp4"
python3 phim/may/srt.py "$MA" "$R/$MA.srt";node phim/bia.mjs "$MA" "$K";cp "$K/$MA-bia-doc.jpg" "$R/$MA.jpg";cp "$K/$MA-bia-ngang.jpg" "$R/$MA-ngang.jpg";cp "phim/$MA/seo.json" "$R/$MA.json"
T=0;python3 phim/may/qa.py "$MA" "$R/$MA.mp4" "$R/$MA.srt" "$K/canh.json" "$K/am.json" "$R/$MA-qa-may.json" || T=1
python3 - "$K/canh.json" "$R" "$MA" <<'P'
import sys,json,subprocess
c=json.load(open(sys.argv[1]))['canh'];t=[round((a+(b-a)*.6)*30) for _,a,b in c];e='+'.join(f'eq(n,{x})' for x in t)
subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'{sys.argv[2]}/{sys.argv[3]}.mp4','-vf',f"select='{e}',scale=216:-1,tile=12x{-(-len(t)//12)}:padding=4",'-fps_mode','vfr','-frames:v','1','-q:v','3',f'{sys.argv[2]}/{sys.argv[3]}-tung-canh.jpg'],check=True)
P
ls -la "$R";exit $T
