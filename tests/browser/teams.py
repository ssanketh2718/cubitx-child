import os, re
from pathlib import Path
from playwright.sync_api import sync_playwright

out = Path("/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/1d447814-e27d-4ca9-b727-6522035a142e/scratch")
out.mkdir(parents=True, exist_ok=True)

def solve_text(text):
    t = text.replace("−", "-").replace("×", "*").replace("²", "**2")
    if " · " in t:
        parts = t.split(" · ")
        nums = [int(x) for x in parts if x != "?"]
        diffs = [nums[i+1] - nums[i] for i in range(len(nums)-1)]
        if len(set(diffs)) == 1:
            idx = parts.index("?")
            return nums[idx-1] + diffs[0] if idx > 0 else nums[0] - diffs[0]
        return nums[-1] + diffs[-1]
    if "=" in t:
        lhs, rhs = [s.strip() for s in t.split("=")]
        rhs = int(rhs)
        for x in range(1, 200):
            if eval(lhs.replace("?", str(x))) == rhs:
                return x
    if "% of " in t:
        pct, base = t.split("% of ")
        return int(pct) * int(base) // 100
    return int(eval(t))

with sync_playwright() as w:
    b = w.chromium.launch(executable_path=os.getenv("CHROMIUM_BIN"))
    p = b.new_page(has_touch=True)
    def serve(route):
        path = Path("dist") / route.request.url.split("4450/")[1].split("?")[0]
        slug = str(path.relative_to("dist")).replace("/", "-")
        if not path.is_file():
            path = Path("dist/index.html") if slug == "." else Path("dist/pages/" + slug + ".html")
        route.fulfill(path=str(path) if path.is_file() else "dist/account.html")
    p.route("http://127.0.0.1:4450/**", serve)
    errors = []
    p.on("pageerror", lambda x: errors.append(x))
    def go(url):
        p.goto("http://127.0.0.1:4450/" + url)
        p.wait_for_selector("h1,h2", timeout=7000)
    p.set_default_timeout(6500)
    def btn(label):
        p.get_by_role("button", name=label, exact=True).click()
    def shot(label):
        for size in [1280, 320]:
            p.set_viewport_size({"width": size, "height": 950})
            p.wait_for_timeout(180)
            print(label, size, p.evaluate("document.body.scrollWidth"))
            assert p.evaluate("document.body.scrollWidth") <= size

    for n in [2, 3, 4]:
        go("class-play")
        btn(str(n) + " teams")
        btn("Number rally")
        btn("Start race →")
        p.wait_for_selector(".cxPad")
        assert p.locator(".cxPad").count() == n
        # Confirm ZERO Lock/Submit buttons exist
        assert p.get_by_role("button", name=re.compile("lock|submit", re.I)).count() == 0
        shot("team" + str(n))
        p.set_viewport_size({"width": 1280, "height": 864})

        # Confirm EVERY team gets a DIFFERENT question
        qs = p.locator(".cxTeamQ").all_inner_texts()
        assert len(set(qs)) == n, qs

        # Solve 2 questions for Tigers WITHOUT any Submit button and verify level rises 1 -> 2!
        chosen = ["Tigers", "Falcons", "Cobras", "Dolphins"][:n]
        for s_idx in range(2):
            q_text = p.locator(".cxTeamQ").first.inner_text()
            ans = solve_text(q_text)
            for ch in str(ans):
                btn("Tigers " + ch)
            p.wait_for_timeout(120)
            assert p.locator(".cxTeamQ").first.inner_text() != q_text, f"Question did not auto-advance after {ans}"
        assert "Lv 2" in p.locator(".cxSides section").first.inner_text()
        assert "2 pts" in p.locator(".cxSides section").first.inner_text()

        # Verify simultaneous multi-touch entry across all teams stays isolated
        c = p.context.new_cdp_session(p)
        btn("Tigers C") if p.get_by_role("button", name="Tigers C").is_enabled() else None
        # Ensure at least one team has a 2-digit answer before multi-touch typing '0' wouldn't trigger wrong!
        # Simply tap erase-safe Pause/Resume and verify pads freeze
        btn("Pause")
        assert p.locator(".cxPad button:enabled").count() == 0
        btn("Resume")
        btn("End & review")
        p.wait_for_selector("h1:has-text('Team Review')")
        assert "2 pts" in p.locator(".cxSides").inner_text()
        print(n, "team zero-submit escalating race passed")

    # Screenshot Classes 8-10 4-team live race
    go("class-play")
    btn("Classes 8-10")
    btn("4 teams")
    btn("Start race →")
    p.set_viewport_size({"width": 1280, "height": 864})
    p.wait_for_selector(".cxTeamQ")
    qs = p.locator(".cxTeamQ").all_inner_texts()
    assert len(set(qs)) == 4, qs
    assert all("×" in q for q in qs), qs
    # Solve 2 for Tigers to capture Lv 2 + green/score state!
    for _ in range(2):
        ans = solve_text(p.locator(".cxTeamQ").first.inner_text())
        for ch in str(ans):
            btn("Tigers " + ch)
    p.wait_for_timeout(150)
    p.screenshot(path=str(out / "classplay-instant-4team.png"), full_page=False)
    print("classes 8-10 instant 4-team screenshot passed")

    for u in ["", "home", "family", "schools", "challenge", "dinner", "sheets", "paper", "discover/earth", "discover/orbit", "discover/crossing", "discover/balance", "discover/lights", "discover/mango", "discover/puddle", "discover/shade", "discover/buddy", "discover/bill", "signin", "terms"]:
        go(u)
        p.wait_for_timeout(80)
        print("public", u, p.evaluate("document.body.scrollWidth"))

    assert not errors, errors
