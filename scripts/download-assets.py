#!/usr/bin/env python3
"""Extract the base64 logo from code-3.html and download all remote images locally."""

from __future__ import annotations

import base64
import pathlib
import re
import urllib.request

SOURCE_HTML = pathlib.Path("/Users/stevenomike7gmail.com/Downloads/code-3.html")
OUT_DIR = pathlib.Path(__file__).resolve().parent.parent / "public" / "images"

REMOTE_ASSETS: list[tuple[str, str]] = [
    (
        "hero-living-room",
        "https://lh3.googleusercontent.com/aida/ALJJyrCxEqe1xQUxzfIrPOGccFvuR9NgDZF2cpWruJHlvY9mF8Mtt2Ylgu86fKhKAg1LSWMsxNSXB_QoNeiibhiw4LPNl_Q3_Zgor0eIcXT-gP6msqE953tR2pmMDf392YYiymlfENMxhIGyThzO08Fhtgoh5yJspRQ1pj-PbMaN4U8xY1Y-8oiq6KP3EDIU0QXWjrMPadO_f2CUTXxJRkUNVW2BAnKzp1k-c0waNbKNNeQ7trtiaVykS21a",
    ),
    (
        "collection-curtains-sheers",
        "https://lh3.googleusercontent.com/aida/ALJJyrDacWUQuJluVSvbk6f_lvElLZayJf7_oNev4yCLmSB-ZMcYTZYIUktQRD3HRxmPcLyTysuXAYUZyXtUktFvKBIF6B21MZSlIspLl9KmI5jXGFicYVvXaQF5aZXB-7nf3ErUEfTcnf1jDDqAp3fL0t6bQCtD7A1SQgU62un_5uf57RK5AyXY3m6SO6uaLCEympTZdcGK2aiJfRSrb5818M6entVYhjQ8IGxKGt-X-vAzlYTgNf7WwvqTacGnAQ",
    ),
    (
        "collection-rods-hardware",
        "https://lh3.googleusercontent.com/aida/ALJJyrCwRWqB0aCsiB_x76rbi0IxW38QWUgbAT5NU4Pz9iTzfFGYzB34PY4FlPpfsbb65_LHraqEzxtle-BuGh7RU4ICDzhB7EzCaICGkBdtPRMdv6QhPk96J0zlk9CxfNeOwRsFTuDAjM7eARTFQ6M9vRA6h3Y5oIZ8x2Zt8iyDM2AwE3PZEz77HsBxdLuis6brREvMP2R5wYv91yVgrX1gR6rhUb8D9wMMZmWRRQC_UWzYlLhBojRe8bUhTt9FMQ",
    ),
    (
        "collection-fine-carpeting",
        "https://lh3.googleusercontent.com/aida/ALJJyrCDh7LTAetgYTlbh83SpnrE3hyHqgdgtnCRYayAJUPbodBxEc0p-1_tuRkfQKshrFswRqX6aLzkxhd2LCqOqMb8eDXHmGafXRfJ8XiF4qAsS5bWzzRUoHsB809ir1jH87bzWjHGCPqhsvzrQ9CNRSu5LPqmZ-5LLqjnUpoltO9lUkY8jRTkXo-0xPtIiokAcPiyoukvXMRufNim1Yis4hermR_fSrzcL-scAzTgMpnfWV5kNX7hFlAweT5Ov4A",
    ),
    (
        "collection-bespoke-furniture",
        "https://lh3.googleusercontent.com/aida/ALJJyrBDiVpazEhuBVviBmnAyMsAveLCnRs_4fmHl8kI1HXXKc54eEidOeUSPEt8_Q-CgxAJBKT0jJZi3Ybkzt4oD81ZQ9FDMvWLKRbmHGB5SOPrm_3PhBuTFRYV0OD5HcKyxd_3b6418R5Rf-BW5zAR_fT-6KWZcX9CRc_75gQzSoy7_wKt06N6r-_znUU9KHXsP_EL91o0Ih0qktlKhWE6c_I8nlb5IuiEZXbdeT8_-BxtTGwhWtOSOdEr9bd899E",
    ),
    (
        "heritage-craftsmanship",
        "https://lh3.googleusercontent.com/aida/ALJJyrAOWOjhd7-Dxi_5Ph1NAdaH0gJrfPrnEE6mmL_37sTZKqxJntEB2TJyDAv3eNdUhDUd7oEoKAGNUCaTCbjWnuKLzhF63S58tVAvMlDP8ejr7mO6ypSwhUlwj0Z5iU7gl6bUcYj3n2ODJSBThLBeDsrioKXhSfVBhOgVo3_8_FtwegGeyp6QBmVhP4w9NUkYZ0KaS3gmHOGovqWG5hTLeGW6_LHbFt6rgpaFT4nt0okwp53nfvkIh4SfGUwBeJGeMQ",
    ),
    (
        "portfolio-private-residence",
        "https://lh3.googleusercontent.com/aida/ALJJyrBgX9JXBqp4IVIJYSSrL2yNiO-v-2UMIIB1Jbns-z020tkmVCM7yVJYXWLS_XvNC1FYyNykOAL_Zy9Ajbj5qrdUnWmKOA-gTON_4V0QzmPvvPSdQ2rg-rdjpWbvoyNbIOMwyKTKcaDg-HCFHANdB9-dZTiwHBB2KZu2FhR3Vd2zej7ZnP-ZBS9nGKhWTozuG2QDmyzIlpe_wAT1s8PC7tf4UvWFInsOs4mDJV7mwlYw2oJzIIRr1CK1HmzhXQ",
    ),
    (
        "portfolio-executive-suite",
        "https://lh3.googleusercontent.com/aida/ALJJyrBvQg3xvDTitxeZUTM1ZtToh1GSnBHKv0O0iiDBD-kSzhlhIH1zAsk30bmtE4vHn9m7KXOyrV19eP1pqhawALhWCffZi_9NeN5CEoGwNK2SPHp5d1Wh0wCKIraY5k-TPTulhsOjvHAGZo-qts8WxG7_wuS0UIiXb5wObD7RzCdTbosf87VLrGTrhRmBetOZSPEiqLKg_L4VzdkbnEi6gBD2lWARyvt_bvbQYdiNTmymBACx2OvCcltsujaKMg",
    ),
    (
        "portfolio-diplomatic-reception",
        "https://lh3.googleusercontent.com/aida/ALJJyrAj675Wlc1IhSYFgVp9mkjNd7LKSldNFzAZdibPzMV6NblupAFmSmUB1FGV-ezYoXBHP91vXlmQ890VOHfjUQQpPrsNFKhvhiiFfyDHdg7VxM4s_hMbWeaMXEWel9MjeM0cHiQU_LfpSsEPfTzIUmpHM7r6-QXnXk0TSRENik_hUv44FRwKEwGL9Q9UMIKuF9-jp2JJlgXmuHP_nddWXswSebxHzFeQJmWK5Otp42XG4mR2P6Bh5cIJuq419w0",
    ),
]


def detect_extension(data: bytes) -> str | None:
    if data.startswith(b"\x89PNG\r\n\x1a\n"):
        return ".png"
    if data.startswith(b"\xff\xd8\xff"):
        return ".jpg"
    if data[:4] == b"RIFF" and data[8:12] == b"WEBP":
        return ".webp"
    return None


def main() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)

    html_text = SOURCE_HTML.read_text(encoding="utf-8")
    match = re.search(r'data:image/png;base64,([A-Za-z0-9+/=]+)', html_text)
    if not match:
        raise RuntimeError("Base64 PNG logo not found in code-3.html")

    logo_bytes = base64.b64decode(match.group(1))
    logo_path = OUT_DIR / "tooja-logo.png"
    logo_path.write_bytes(logo_bytes)
    print(f"Extracted {logo_path.name} ({len(logo_bytes):,} bytes)")

    for name, url in REMOTE_ASSETS:
        req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
        with urllib.request.urlopen(req, timeout=30) as resp:
            data = resp.read()
        ext = detect_extension(data)
        if ext is None:
            print(f"SKIP {name}: response is not a valid image (likely requires Google Sign-In)")
            continue
        dest = OUT_DIR / f"{name}{ext}"
        dest.write_bytes(data)
        print(f"Downloaded {dest.name} ({len(data):,} bytes)")


if __name__ == "__main__":
    main()
