#!/usr/bin/env bash
# tools/split_chapters.sh 的测试：合成一段 3 秒、120 帧的测试画面 + 正弦音，按 1.0、2.0 秒切成三段，检查：
#   三段都是 120/1、1920×1080（这里用 320×180 加快）、有音轨；三段帧数加起来 = 360；拼回去还是 360 帧。
set -euo pipefail
cd "$(dirname "$0")/.."
T=$(mktemp -d)
ffmpeg -y -loglevel error -f lavfi -i testsrc2=size=320x180:rate=120 -t 3 -c:v libx264 -pix_fmt yuv420p "$T/full.mp4"
ffmpeg -y -loglevel error -f lavfi -i sine=frequency=440:sample_rate=48000 -t 3 -c:a aac "$T/mix.m4a"
SRC="$T/full.mp4" MIX="$T/mix.m4a" OUT="$T/out" NAME=test CUTS="1.0 2.0" DUR=3 TARGET_MB=1 tools/split_chapters.sh ep07-rpgmaps > "$T/log" 2>&1 || { cat "$T/log"; echo "FAIL: split exited non-zero"; exit 1; }
n=0; total=0
for f in "$T"/out/test-第{1,2,3}段.mp4; do
  [ -f "$f" ] || { echo "FAIL: missing $f"; exit 1; }
  fr=$(ffprobe -v error -select_streams v:0 -count_frames -show_entries stream=nb_read_frames,r_frame_rate -of csv=p=0 "$f")
  case "$fr" in 120/1,*) ;; *) echo "FAIL: $f rate $fr"; exit 1;; esac
  a=$(ffprobe -v error -select_streams a:0 -show_entries stream=codec_name -of csv=p=0 "$f"); [ "$a" = aac ] || { echo "FAIL: $f no audio"; exit 1; }
  total=$((total + ${fr#*,})); n=$((n + 1))
done
[ "$total" -eq 360 ] || { echo "FAIL: frames $total != 360"; exit 1; }
printf "file '%s'\n" "$T"/out/test-第{1,2,3}段.mp4 > "$T/list.txt"
ffmpeg -y -loglevel error -f concat -safe 0 -i "$T/list.txt" -c copy "$T/joined.mp4"
j=$(ffprobe -v error -select_streams v:0 -count_frames -show_entries stream=nb_read_frames -of csv=p=0 "$T/joined.mp4")
[ "$j" -eq 360 ] || { echo "FAIL: joined frames $j != 360"; exit 1; }
# 用户拼成一整条的方式（tools/join_chapters.sh）：画面无损拼接 + 原始整条音轨，音频长度要和画面一样、不能有空白
MIX="$T/mix.m4a" tools/join_chapters.sh "$T/out" test "$T/full-joined.mp4" > /dev/null 2>&1 || { echo "FAIL: join_chapters exited non-zero"; exit 1; }
vd=$(ffprobe -v error -select_streams v:0 -show_entries stream=duration -of csv=p=0 "$T/full-joined.mp4"); ad=$(ffprobe -v error -select_streams a:0 -show_entries stream=duration -of csv=p=0 "$T/full-joined.mp4")
python3 -c "import sys; v,a=$vd,$ad; sys.exit(0 if abs(v-a) < 0.03 else 1)" || { echo "FAIL: joined audio $ad vs video $vd"; exit 1; }
gaps=$(ffmpeg -i "$T/full-joined.mp4" -af silencedetect=noise=-50dB:d=0.01 -f null - 2>&1 | grep -c "silence_start" || true)
[ "$gaps" -eq 0 ] || { echo "FAIL: $gaps silent gaps in joined audio"; exit 1; }
rm -rf "$T"
echo "OK ($n parts, $total frames, concat $j, joined audio $ad s / video $vd s, no gaps)"
