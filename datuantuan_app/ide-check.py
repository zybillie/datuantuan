import ctypes, win32gui, win32con, time
from PIL import Image

hwnd = 5776316
left, top, right, bottom = win32gui.GetWindowRect(hwnd)
w, h = right - left, bottom - top
print('rect:', (left, top, w, h))

# 用 PrintWindow(PW_RENDERFULLCONTENT=2) 抓取窗口，不依赖屏幕
hdc = win32gui.GetWindowDC(hwnd)
mfcDC = ctypes.windll.gdi32.CreateCompatibleDC(hdc)
bmp = ctypes.windll.gdi32.CreateCompatibleBitmap(hdc, w, h)
ctypes.windll.gdi32.SelectObject(mfcDC, bmp)
ok = ctypes.windll.user32.PrintWindow(hwnd, mfcDC, 2)
print('PrintWindow ok:', ok)

class BITMAPINFOHEADER(ctypes.Structure):
    _fields_ = [('biSize', ctypes.c_uint32), ('biWidth', ctypes.c_int32),
                ('biHeight', ctypes.c_int32), ('biPlanes', ctypes.c_uint16),
                ('biBitCount', ctypes.c_uint16), ('biCompression', ctypes.c_uint32),
                ('biSizeImage', ctypes.c_uint32), ('biXPelsPerMeter', ctypes.c_int32),
                ('biYPelsPerMeter', ctypes.c_int32), ('biClrUsed', ctypes.c_uint32),
                ('biClrImportant', ctypes.c_uint32)]
bi = BITMAPINFOHEADER()
bi.biSize = ctypes.sizeof(BITMAPINFOHEADER)
bi.biWidth, bi.biHeight, bi.biPlanes, bi.biBitCount = w, h, 1, 32
buf = ctypes.create_string_buffer(w * h * 4)
ctypes.windll.gdi32.GetDIBits(mfcDC, bmp, 0, h, buf, ctypes.byref(bi), 0)

img = Image.frombuffer('RGBA', (w, h), buf, 'raw', 'BGRA', 0, 1)
out = r"C:\Users\imgiv\Desktop\manong\project\datuantuan\_reverse\devtools-run.png"
img=img.transpose(Image.Transpose.FLIP_TOP_BOTTOM); img.thumbnail((950,650)); img.save('ide-local.png')
print('saved:', out, 'size=', (w, h))
ctypes.windll.gdi32.DeleteObject(bmp)
ctypes.windll.gdi32.DeleteDC(mfcDC)
win32gui.ReleaseDC(hwnd, hdc)

