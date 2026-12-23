// SilverBullet 3.0.1 management UI only. No access to space code or APIs.
(() => {
  const central = location.pathname === '/.auth/central/login' &&
    document.querySelector('base[href="/.auth/central/"]');
  if (!central && !document.querySelector('base[href="/.dashboard/"]')) return;
  const words = {
    "Spaces": "空间",
    "Users": "用户",
    "Profile": "个人资料",
    "Settings": "设置",
    "Status": "状态",
    "Dashboard": "管理面板",
    "Profile menu": "个人菜单",
    "Edit profile": "编辑个人资料",
    "Sign out": "退出登录",
    "Sections": "导航",
    "Return to spaces": "返回空间列表",
    "This page does not exist.": "此页面不存在。",
    "Sign in": "登录",
    "Continue to": "登录到",
    "Username": "用户名",
    "Password": "密码",
    "Show password": "显示密码",
    "Hide password": "隐藏密码",
    "Show": "显示",
    "Hide": "隐藏",
    "Shared computer (sign out when the browser closes)": "公用电脑（关闭浏览器后退出登录）",
    "Encrypt local data on this device": "加密此设备上的本地数据",
    "Server": "服务器",
    "Authentication": "身份验证",
    "Search": "搜索",
    "APIs": "接口",
    "Settings section": "设置分区",
    "Server name": "服务器名称",
    "Server address": "服务器地址",
    "Where people reach this server for management and sign-in.": "用户通过此地址管理服务器和登录。",
    "Save": "保存",
    "Save changes": "保存更改",
    "Cancel": "取消",
    "Close": "关闭",
    "Create": "创建",
    "Change": "更改",
    "Delete": "删除",
    "Remove": "移除",
    "Edit": "编辑",
    "Back": "返回",
    "Copy": "复制",
    "Revoke": "撤销",
    "SSO is disabled.": "尚未启用单点登录（SSO）。",
    "Local accounts can always sign in with a username and password.": "本地账号始终可以使用用户名和密码登录。",
    "Set up SSO": "配置单点登录",
    "Provider": "身份提供方",
    "Issuer URL": "签发者地址",
    "Callback URL": "回调地址",
    "Copy callback URL": "复制回调地址",
    "Client ID": "客户端 ID",
    "Client secret": "客户端密钥",
    "Workspace domain": "工作区域名",
    "Sign-in requires this verified Google Workspace organization.": "仅允许来自此已验证 Google Workspace 组织的用户登录。",
    "Sign-in button label": "登录按钮文字",
    "Save and test sign-in": "保存并测试登录",
    "Search model": "搜索模型",
    "None (full-text search only)": "无（仅全文搜索）",
    "Index progress for each space is on": "查看各空间的索引进度，请前往",
    "Status → Search": "状态 → 搜索",
    "Runtime API": "运行时 API",
    "Enable runtime API": "启用运行时 API",
    "No Chrome or Chromium found on this server.": "服务器上未找到 Chrome 或 Chromium。",
    "Stop idle runtimes after (minutes)": "停止空闲运行时的等待时间（分钟）",
    "A runtime with no requests for this long is stopped and keeps its index; the next request starts it again. 0 keeps runtimes running.": "超过此时长未收到请求的运行时会停止并保留索引，下次收到请求时重新启动。设为 0 可保持运行。",
    "Enable MCP": "启用 MCP",
    "Running runtimes are under": "查看正在运行的实例，请前往",
    "Status → Runtimes": "状态 → 运行时",
    ", connected apps under": "，查看已连接的应用，请前往",
    "Status → Connected apps": "状态 → 已连接的应用",
    "Runtimes": "运行时",
    "Connected apps": "已连接的应用",
    "Sync": "同步",
    "Runtimes currently running for the runtime API.": "当前为运行时 API 提供服务的实例。",
    "No runtimes have been started.": "尚未启动任何运行时。",
    "No apps are connected.": "尚未连接任何应用。",
    "No spaces sync with Git.": "没有空间在使用 Git 同步。",
    "No search model is chosen. Choose one in": "尚未选择搜索模型。请前往",
    "Settings → Search": "设置 → 搜索",
    "All indexes up to date": "所有索引均已更新",
    "Space": "空间",
    "Pages": "页面数",
    "Full text": "全文搜索",
    "Semantic search": "语义搜索",
    "Size": "大小",
    "Ready": "就绪",
    "Off": "关闭",
    "Indexing": "正在建立索引",
    "Used for revision history and collaboration features.": "用于记录历史版本和协作。",
    "Full name": "姓名",
    "Email": "电子邮箱",
    "Name": "名称",
    "Role": "角色",
    "Last login": "上次登录",
    "you": "你",
    "admin": "管理员",
    "user": "普通用户",
    "Create user": "创建用户",
    "Login method": "登录方式",
    "Login method:": "登录方式　",
    "Local": "本地账号",
    "Enable an SSO provider to add SSO users.": "请先启用单点登录服务，再添加 SSO 用户。",
    "Admin": "管理员",
    "Used to attribute changes in revision history.": "用于标记历史版本中的修改者。",
    "Account & access": "账号与权限",
    "Security": "安全",
    "API tokens": "API 令牌",
    "Account": "账号",
    "Disabled": "已禁用",
    "Administrator": "管理员",
    "Set password": "设置密码",
    "New password": "新密码",
    "Confirm password": "确认密码",
    "No tokens.": "暂无令牌。",
    "Create token": "创建令牌",
    "Sessions": "登录会话",
    "Sign out everywhere": "退出所有设备",
    "Delete user": "删除用户",
    "New space": "新建空间",
    "Personal space": "个人空间",
    "Journal, quick notes and tasks": "日记、随笔和任务",
    "Team space": "团队空间",
    "Meeting notes, decisions and action items": "会议记录、决策和待办事项",
    "Blank space": "空白空间",
    "Start from nothing": "从空白开始",
    "From a Git repository": "从 Git 仓库导入",
    "Start from a Git repository": "从 Git 仓库开始",
    "Starting from:": "起始模板　",
    "Open space ↗": "打开空间 ↗",
    "Space settings": "空间设置",
    "General": "常规",
    "Access": "访问权限",
    "Revisions": "版本历史",
    "Advanced": "高级",
    "Hostname": "主机名",
    "New hostname": "新主机名",
    "Path": "路径",
    "Folder": "文件夹",
    "✓ directory exists": "✓ 目录已存在",
    "Browse…": "浏览…",
    "Index page": "首页",
    "Who has access": "访问权限",
    "Note: write members can also author scripts (Space Lua, install libraries and plugs) that run for anyone who opens this space.": "注意，拥有写入权限的成员也可以编写 Space Lua 脚本、安装库和插件。这些代码会在任何人打开此空间时运行。",
    "Public (not signed in)": "访客（未登录）",
    "No access": "禁止访问",
    "Read": "读取",
    "Read & write": "读写",
    "User": "用户",
    "Write": "写入",
    "User permissions": "用户权限",
    "Freeze this space": "冻结此空间",
    "Nobody can write, including admins.": "所有人都无法写入，包括管理员。",
    "Mode": "模式",
    "Disabled: revision support switched off": "禁用版本历史",
    "Managed: SilverBullet periodically commits automatically": "托管模式，由 SilverBullet 定期自动提交",
    "Unmanaged: show revisions only, no auto commit": "非托管模式，仅显示版本历史，不自动提交",
    "Commit frequency": "提交频率",
    "Responsive — about 30 seconds": "快速（约 30 秒）",
    "Balanced — about 2 minutes": "均衡（约 2 分钟）",
    "Relaxed — about 5 minutes": "低频（约 5 分钟）",
    "Shell commands": "Shell 命令",
    "Enable shell commands": "启用 Shell 命令",
    "For added security, leave shell off unless this space needs to run server commands.": "为保障安全，建议仅在此空间需要运行服务器命令时启用 Shell。",
    "Choose a search model in Settings → Search to turn on semantic search.": "在「设置 → 搜索」中选择搜索模型后即可启用语义搜索。",
    "Remove space": "移除空间",
    "Remove this space from the server. Its files stay on disk unless you also delete them.": "从服务器移除此空间。除非同时选择删除文件，否则文件会保留在磁盘上。",
    "Also delete all my files": "同时删除我的所有文件",
    "Permanently deletes the space's folder and everything in it. This cannot be undone.": "将永久删除此空间的文件夹及其中的所有内容。此操作无法撤销。",
    "Connect a sign-in provider": "连接身份提供方",
    "Local accounts remain available. SSO accounts must be added by an administrator.": "仍可使用本地账号。单点登录账号须由管理员添加。",
    "The public HTTPS address people use to sign in to this server.": "用户登录此服务器的公共 HTTPS 地址。",
    "Create a Web application OAuth client in Google Cloud and add the callback below as an authorized redirect URI. Configure the consent screen for your Workspace organization.": "在 Google Cloud 创建网页应用 OAuth 客户端，将下方的回调地址添加为已获授权的重定向 URI，并为 Workspace 组织配置授权同意屏幕。",
    "API settings saved.": "接口设置已保存。",
    "Server settings saved.": "服务器设置已保存。",
    "Space settings saved.": "空间设置已保存。",
    "Profile saved.": "个人资料已保存。"
  };

  const key = 'silverbullet.language:/.dashboard/';
  let zh = true;
  try { zh = localStorage.getItem(key) !== 'en'; } catch { /* Session only */ }
  const style = document.createElement('style');
  style.textContent = `
    #sb-dashboard-language {
      flex: none; display: inline-flex; align-items: center; margin: 0 4px 0 auto;
      color: inherit; background: transparent; border: 1px solid color-mix(in srgb,currentColor 22%,transparent);
      border-radius: 9px; padding: 2px; cursor: pointer; font: 600 12px/24px system-ui,sans-serif;
    }
    #sb-dashboard-language span { min-width: 28px; border-radius: 6px; opacity: .7; }
    #sb-dashboard-language .active { color: white; background: #3457ca; opacity: 1; }
    #sb-dashboard-language:focus-visible { outline: 2px solid currentColor; outline-offset: 2px; }
    .sb-management-header .sb-wordmark, .sb-auth-header .sb-auth-brand { min-width: 0; }
    .sb-management-header .sb-wordmark span, .sb-auth-header .sb-auth-brand span {
      overflow: hidden; white-space: nowrap; text-overflow: ellipsis;
    }
  `;
  document.head.append(style);
  const toggle = document.createElement('button');
  toggle.id = 'sb-dashboard-language';
  toggle.type = 'button';
  toggle.translate = false;
  for (const name of ['中', 'EN']) {
    const part = document.createElement('span');
    part.textContent = name;
    toggle.append(part);
  }
  toggle.onclick = () => {
    zh = !zh;
    try { localStorage.setItem(key, zh ? 'zh-CN' : 'en'); } catch { /* Session only */ }
    render();
  };

  // Only change static controls. In particular, h1 can be an account or space
  // name, and a select option without a value uses its text for submission.
  const labels = [
    '.sb-management-nav-item', '.sb-tab', 'label', 'legend', 'th', 'h2', 'h3',
    '.sb-button', '.sb-link-button', '[role=menuitem]', '.sb-anchored-menu button',
    '.sb-help-text', '.sb-help-text a', '.sb-starter-name', '.sb-starter-description',
    '.sb-alert', '.sb-alert > span', '.sb-badge', '.sb-dashboard-ok', '.sb-search-summary', '.sb-search-spaces-status',
    'p:not([class])', 'p > b', 'p > strong', 'p > a', 'option[value]',
  ].join(',');
  const originals = new WeakMap();
  function patch(node, attr, allowed = true) {
    const current = attr ? node.getAttribute(attr) : node.data;
    const values = originals.get(node) || new Map();
    const pair = values.get(attr);
    const source = pair && pair.output === current ? pair.source : current;
    const token = source.trim();
    let word = Object.hasOwn(words, token) ? words[token] : null;
    if (!attr && node.parentElement.matches('#space-hostname option[value=primary]') && token.startsWith('Primary hostname — ')) {
      word = token.replace('Primary hostname — ', '主机名 — ');
    }
    const output = zh && allowed && word ? source.replace(token, () => word) : source;
    if (output === current) return;
    if (output !== source) {
      values.set(attr, {source, output});
      originals.set(node, values);
    } else values.delete(attr);
    if (attr) node.setAttribute(attr, output);
    else node.data = output;
  }

  function render() {
    const header = document.querySelector('.sb-management-header, .sb-auth-header');
    if (header && toggle.parentElement !== header) {
      header.insertBefore(toggle, header.querySelector('.sb-dashboard-profile'));
    }
    toggle.title = zh ? '切换到英文 · Switch to English' : 'Switch to Chinese · 切换到中文';
    toggle.setAttribute('aria-label', toggle.title);
    toggle.setAttribute('aria-pressed', String(zh));
    toggle.children[0].classList.toggle('active', zh);
    toggle.children[1].classList.toggle('active', !zh);
    document.documentElement.lang = zh ? 'zh-CN' : 'en';
    document.title = central
      ? (zh ? 'SilverBullet 登录' : 'SilverBullet Login')
      : (zh ? 'SilverBullet 管理面板' : 'SilverBullet Dashboard');
    const route = location.pathname.slice(new URL(document.baseURI).pathname.length);
    const heading = /^(|login|new|users|users\/new|profile|settings|status)\/?$/.test(route);
    for (const el of document.querySelectorAll(labels + ',h1')) {
      if (el.closest('.sb-wordmark,.sb-auth-brand,.sb-management-row,.sb-user-link,pre,code,[contenteditable]')) continue;
      for (const node of el.childNodes) {
        if (node.nodeType === Node.TEXT_NODE) patch(node, null, el.tagName !== 'H1' || heading);
      }
    }
    // User roles, public access and login hints have adjacent data fields.
    if (route === 'users') {
      for (const role of document.querySelectorAll('tbody tr > td:nth-child(2)')) {
        if (role.firstChild?.nodeType === Node.TEXT_NODE) patch(role.firstChild);
      }
    }
    for (const el of document.querySelectorAll('.sb-auth-description, .sb-access-who')) {
      if (el.firstChild?.nodeType === Node.TEXT_NODE && !el.querySelector('a,button')) patch(el.firstChild);
    }
    for (const el of document.querySelectorAll('button[aria-label],nav[aria-label],a.sb-button-icon[aria-label]')) {
      if (el !== toggle) patch(el, 'aria-label');
    }
  }
  const observer = new MutationObserver(render);
  observer.observe(document.body, {subtree: true, childList: true, characterData: true});
  render();
})();
