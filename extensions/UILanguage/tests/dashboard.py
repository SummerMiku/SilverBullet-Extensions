"""Disposable account-backed Dashboard on loopback. Never reads an existing space."""
import argparse
import secrets
import subprocess
import time
from contextlib import ExitStack
from pathlib import Path
from urllib.error import URLError
from urllib.request import urlopen

from playwright.sync_api import expect, sync_playwright

EXT = Path(__file__).resolve().parents[1]
OUT = EXT.parents[1] / "output/playwright"
SB = "ghcr.io/silverbulletmd/silverbullet:3.0.1-slim"
NGINX = "nginx:stable-alpine@sha256:83cc137be6094da4a311e2882a048eb15d463ff06250f4c05dd611d27468bdce"


def docker(*args):
    return subprocess.check_output(["docker", *args], text=True).strip()


def check(base, password):
    OUT.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as pw:
        browser = pw.chromium.launch()
        page = browser.new_page(color_scheme="dark", viewport={"width": 1100, "height": 670})
        errors = []
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.set_default_timeout(10000)
        page.goto(base + "/")
        toggle = page.locator("#sb-dashboard-language")
        heading = page.locator("h1")
        expect(heading).to_have_text("登录")
        page.fill("#username", "Settings")
        page.fill("#password", password)
        toggle.click()
        expect(heading).to_have_text("Sign in")
        expect(page.locator("#username")).to_have_value("Settings")
        toggle.click()
        page.click("[type=submit]")
        expect(heading).to_have_text("空间")
        expect(page.locator(".sb-management-row-main")).to_have_text("Save")
        page.locator(".sb-dashboard-profile").click()
        expect(page.locator(".sb-anchored-menu-title")).to_have_text("Settings")
        page.locator(".sb-dashboard-profile").click()

        def open_section(name):
            page.locator(".sb-management-nav-item").get_by_text(name, exact=True).click()
            expect(heading).to_have_text(name)

        open_section("用户")
        page.locator(".sb-user-link").click()
        expect(heading).to_contain_text("Settings")
        open_section("个人资料")
        expect(page.get_by_text("姓名", exact=True)).to_be_visible()
        open_section("设置")
        tabs = page.locator(".sb-tab")
        expect(tabs).to_have_text(["服务器", "身份验证", "搜索", "接口"])
        expect(page.locator("#server-primary-url")).to_have_value(base)
        page.screenshot(path=OUT / "dashboard.png")
        server = page.locator("#server-name")
        server.fill("Save")
        toggle.click()
        expect(heading).to_have_text("Settings")
        expect(server).to_have_value("Save")
        toggle.click()
        page.get_by_text("保存", exact=True).click()
        expect(page.get_by_text("服务器设置已保存。", exact=True)).to_be_visible()
        expect(page.locator(".sb-wordmark span")).to_have_text("Save")
        toggle.click()
        page.reload()
        expect(heading).to_have_text("Settings")
        expect(server).to_have_value("Save")
        toggle.click()
        for tab, label in [("身份验证", "配置单点登录"), ("搜索", "搜索模型"), ("接口", "启用 MCP")]:
            tabs.get_by_text(tab, exact=True).click()
            expect(page.get_by_text(label, exact=True)).to_be_visible()
        open_section("状态")
        expect(tabs).to_have_text(["运行时", "已连接的应用", "搜索", "同步"])
        tabs.get_by_text("搜索", exact=True).click()
        expect(page.locator(".sb-search-spaces-name")).to_have_text("Save")
        open_section("设置")
        page.set_viewport_size({"width": 375, "height": 730})
        page.locator("select").first.select_option("authentication")
        expect(page.get_by_text("配置单点登录")).to_be_visible()
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
        expect(toggle).to_be_in_viewport()
        toggle.click()
        expect(heading).to_have_text("Settings")
        toggle.click()
        page.locator("select").first.select_option("server")
        expect(server).to_have_value("Save")
        page.screenshot(path=OUT / "dashboard-mobile.png")
        page.goto(base + "/demo/")
        expect(page.locator("#sb-ui-language")).to_be_visible(timeout=20000)
        expect(toggle).to_have_count(0)
        # Saving the server address switches new sessions to central sign-in.
        fresh = browser.new_page()
        fresh.on("pageerror", lambda e: errors.append(str(e)))
        fresh.goto(base + "/.dashboard/settings")
        fresh.wait_for_url("**/.auth/central/login**", timeout=8000)
        expect(fresh.locator("h1")).to_have_text("登录")
        fresh.locator("#sb-dashboard-language").click()
        expect(fresh.locator("h1")).to_have_text("Sign in")
        fresh.reload()
        expect(fresh.locator("h1")).to_have_text("Sign in")
        fresh.fill("#username", "Settings")
        fresh.fill("#password", password)
        fresh.click("[type=submit]")
        expect(fresh.locator("h1")).to_have_text("Settings")
        fresh.locator("#sb-dashboard-language").click()
        expect(fresh.locator("h1")).to_have_text("设置")
        assert not errors, errors
        browser.close()
        print("PASS: login, navigation, settings save, dynamic tabs, data, reload, mobile and editor")


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--preview", action="store_true", help="Keep a fresh demo on localhost:3396")
    preview = parser.parse_args().preview
    name = "sb-dashboard-" + secrets.token_hex(4)
    password = secrets.token_urlsafe(12)
    with ExitStack() as cleanup:
        docker("network", "create", name)
        cleanup.callback(docker, "network", "rm", name)
        backend = docker(
            "run", "--rm", "-d", "--name", name + "-server", "--network", name,
            "--network-alias", "silverbullet", "--tmpfs", "/data",
            "--mount", f"type=bind,src={EXT},dst=/ext,readonly",
            "-e", "DEMO_PASSWORD=" + password, "--entrypoint", "/bin/sh", SB, "-ec",
            '/silverbullet setup /data --admin "Settings:$DEMO_PASSWORD" --space Save --at /demo/; '
            'unset DEMO_PASSWORD; cd /data/spaces/*; mkdir -p Library; '
            'cp -R /ext/UILanguage.md /ext/UILanguage Library/; exec /silverbullet /data')
        cleanup.callback(docker, "stop", backend)
        folder = EXT / "dashboard"
        port = "3396" if preview else ""
        edge = docker(
            "run", "--rm", "-d", "--name", name + "-web", "--network", name,
            "-p", f"127.0.0.1:{port}:8080",
            "--mount", f"type=bind,src={folder},dst=/opt/dashboard,readonly",
            "--mount", f"type=bind,src={folder / 'default.conf'},dst=/etc/nginx/conf.d/default.conf,readonly",
            NGINX)
        cleanup.callback(docker, "stop", edge)
        base = "http://" + docker("port", edge, "8080/tcp").replace("127.0.0.1", "localhost")
        for _ in range(35):
            try:
                with urlopen(base + "/", timeout=2) as response:
                    assert response.read().count(b"assets/ui-language.js") == 1
                    break
            except URLError:
                time.sleep(.4)
        else:
            raise RuntimeError("Dashboard failed to start")
        if preview:
            cleanup.pop_all()
            print(base + "/.dashboard/settings", "Settings", password)
            print(f"docker stop {name}-web {name}-server")
            print(f"docker network rm {name}")
        else:
            check(base, password)


if __name__ == "__main__":
    main()
