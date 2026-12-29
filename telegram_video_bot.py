#!/usr/bin/env python3
"""
Awn Telegram-to-Google-Drive Video Bot (Zero-dependency using stdlib + yt-dlp)
Send any YouTube / Facebook / Instagram / TikTok video link to your OWN private
Telegram bot from your iPhone or Android, and this script downloads it into
your Google Drive for Desktop folder automatically.

Setup:
1. Create a bot with @BotFather on Telegram and copy your BOT_TOKEN.
2. Find your Telegram numeric user ID (e.g. via @userinfobot) so ONLY YOU can use it.
3. Run: python3 telegram_video_bot.py
"""
import json
import os
import re
import subprocess
import time
import urllib.parse
import urllib.request

CONFIG_PATH = os.path.join(os.path.dirname(os.path.abspath(__file__)), "bot_config.json")
URL_RE = re.compile(r"https?://[^\s]+", re.IGNORECASE)


def load_or_create_config():
    if os.path.exists(CONFIG_PATH):
        with open(CONFIG_PATH, "r", encoding="utf-8") as f:
            return json.load(f)
    print("=== إعداد بوت عَوْن الخاص بيك (تليجرام -> Google Drive) ===")
    token = input("1) الصق توكن البوت من @BotFather: ").strip()
    owner_id = input("2) الصق رقم حسابك في تليجرام (من @userinfobot - لحمايتك): ").strip()
    drive_dir = input("3) مسار مجلد Google Drive على جهازك (مثال: G:\\My Drive\\AwnVideos أو ./AwnVideos): ").strip() or "./AwnVideos"
    os.makedirs(drive_dir, exist_ok=True)
    cfg = {"token": token, "owner_id": str(owner_id), "drive_dir": drive_dir}
    with open(CONFIG_PATH, "w", encoding="utf-8") as f:
        json.dump(cfg, f, ensure_ascii=False, indent=2)
    return cfg


def tg_call(token, method, params=None):
    url = f"https://api.telegram.org/bot{token}/{method}"
    data = urllib.parse.urlencode(params or {}).encode("utf-8")
    req = urllib.request.Request(url, data=data)
    with urllib.request.urlopen(req, timeout=45) as resp:
        return json.loads(resp.read().decode("utf-8"))


def send_reply(token, chat_id, text):
    try:
        tg_call(token, "sendMessage", {"chat_id": chat_id, "text": text})
    except Exception as exc:
        print("Failed to reply:", exc)


def main():
    cfg = load_or_create_config()
    token = cfg["token"]
    owner_id = str(cfg.get("owner_id", "")).strip()
    drive_dir = cfg["drive_dir"]
    os.makedirs(drive_dir, exist_ok=True)

    print(f"Awn bot is running! Saving videos into: {drive_dir}")
    offset = 0
    while True:
        try:
            res = tg_call(token, "getUpdates", {"timeout": 30, "offset": offset})
            for upd in res.get("result", []):
                offset = upd["update_id"] + 1
                msg = upd.get("message") or {}
                chat_id = msg.get("chat", {}).get("id")
                sender_id = str(msg.get("from", {}).get("id", ""))
                text = msg.get("text", "")
                if not chat_id or not text:
                    continue
                if owner_id and sender_id != owner_id:
                    send_reply(token, chat_id, "البوت ده خاص بالمالك فقط.")
                    continue
                urls = URL_RE.findall(text)
                if not urls:
                    send_reply(token, chat_id, "ابعتلي أي رابط فيديو (يوتيوب / فيسبوك / إنستجرام / تيك توك) وهنزلهولك في Google Drive!")
                    continue
                for video_url in urls:
                    send_reply(token, chat_id, f"جاري تنزيل الفيديو إلى Google Drive...\n{video_url}")
                    cmd = ["yt-dlp", "-f", "bv*+ba/b", "--merge-output-format", "mp4", "-P", drive_dir, video_url]
                    proc = subprocess.run(cmd, capture_output=True, text=True)
                    if proc.returncode == 0:
                        send_reply(token, chat_id, f"تم التنزيل والحفظ في مجلد Google Drive بنجاح!")
                    else:
                        err_tail = (proc.stderr or proc.stdout)[-250:]
                        send_reply(token, chat_id, f"حصل خطأ أثناء التنزيل:\n{err_tail}")
        except KeyboardInterrupt:
            print("Stopped.")
            break
        except Exception as exc:
            print("Polling error:", exc)
            time.sleep(5)


if __name__ == "__main__":
    main()
