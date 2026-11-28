#!/usr/bin/env python3
"""tools/subset_font.py 的测试：python3 tools/test_subset_font.py"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from subset_font import used_chars  # noqa: E402

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def test_scans_nested_scene_and_level_files():
    chars = used_chars(os.path.join(ROOT, 'ep07-rpgmaps'))
    for c in '岛屿编年残页':          # 只出现在 src/scenes/drehmal.js 里
        assert c in chars, c
    for c in '神殿守卫':              # src/levels/drehmal.js
        assert c in chars, c

if __name__ == '__main__':
    test_scans_nested_scene_and_level_files(); print('OK (1 test)')
