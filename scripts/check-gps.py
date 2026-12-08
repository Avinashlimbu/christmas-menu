"""Exit 1 if any given JPEG still has EXIF GPS data. Usage: python3 scripts/check-gps.py files..."""
import struct, sys

def has_gps(path):
    b = open(path, 'rb').read()
    i = 2
    while i + 4 <= len(b) and b[i] == 0xFF:
        marker, size = b[i + 1], struct.unpack('>H', b[i + 2:i + 4])[0]
        seg = b[i + 4:i + 2 + size]
        if marker == 0xE1 and seg.startswith(b'Exif\0\0'):
            t = seg[6:]
            e = '<' if t[:2] == b'II' else '>'
            off = struct.unpack(e + 'I', t[4:8])[0]
            n = struct.unpack(e + 'H', t[off:off + 2])[0]
            for k in range(n):
                if struct.unpack(e + 'H', t[off + 2 + 12 * k:off + 4 + 12 * k])[0] == 0x8825:
                    return True
        if marker == 0xDA:
            break
        i += 2 + size
    return False

bad = [p for p in sys.argv[1:] if has_gps(p)]
for p in bad:
    print('GPS FOUND:', p)
print(f'{len(sys.argv) - 1 - len(bad)} clean, {len(bad)} with GPS')
sys.exit(1 if bad else 0)
