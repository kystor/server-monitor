import { UI_STYLES, FAVICON_LINK, escapeHtml } from './ui.js';

export function loginPageHtml(next, theme, siteTitle = '') {
  const brand = escapeHtml(String(siteTitle || '').trim() || 'CF Monitor');
  const themeClass = /^theme[1-8]$/.test(String(theme || '')) ? theme : 'theme1';
  // 只允许站内路径，不能利用登录页跳转到外站。
  const target = String(next).startsWith('/') && !String(next).startsWith('//') && !/[\\\\\r\n]/.test(next) ? String(next) : '/';
  return `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>登录 · ${brand}</title>${FAVICON_LINK}<style>${UI_STYLES}
html,body{min-height:100dvh}
body{margin:0;background:var(--ui-body-bg);background-attachment:fixed;background-repeat:no-repeat;color:var(--ui-text);font-family:"Segoe UI","PingFang SC",sans-serif}
main{max-width:420px;min-height:100dvh;margin:0 auto;padding:24px;display:grid;place-items:center}form{width:100%;display:grid;gap:16px;padding:32px;background:var(--ui-surface);backdrop-filter:var(--ui-glass-filter);-webkit-backdrop-filter:var(--ui-glass-filter);border:1px solid var(--ui-line);border-radius:18px;box-shadow:0 1px 2px rgba(15,23,42,.04),0 24px 48px -20px rgba(15,23,42,.18)}
h1{font-size:24px;margin:0}p{line-height:1.6}label{display:grid;gap:8px}input,button{font:inherit;font-size:16px;min-height:46px;padding:10px 14px;border:1px solid var(--ui-input-line);border-radius:10px;background:var(--ui-input);color:var(--ui-text)}input:focus{border-color:#93b8f8;box-shadow:0 0 0 3px rgba(59,130,246,.16);outline:none}button{background:linear-gradient(180deg,#2f6df0,#2563eb);border:0;font-weight:600;box-shadow:0 8px 20px -8px rgba(37,99,235,.8);cursor:pointer;color:#fff;cursor:pointer}
.password-wrap{position:relative}.password-wrap input{width:100%;box-sizing:border-box;padding-right:60px}.toggle-password{position:absolute;right:2px;top:50%;transform:translateY(-50%);min-height:44px;min-width:44px;padding:4px 10px;border:0;background:transparent;box-shadow:none;color:var(--ui-muted);font-size:14px;cursor:pointer}.toggle-password:hover{color:#2563eb}
#message{min-height:24px;margin:0;color:var(--ui-bad)}a{color:var(--ui-accent);text-decoration:none}a:hover{text-decoration:underline}</style></head>
<body class="${themeClass}"><main><form id="login"><h1>登录工作台</h1><p>使用你的管理账号登录。终端连接遇到登录失效时，可在这里重新验证身份。</p>
<label>用户名<input id="username" name="username" autocomplete="username" required maxlength="80"></label>
<label>密码<span class="password-wrap"><input id="password" name="password" type="password" autocomplete="current-password" required maxlength="256"><button class="toggle-password" id="toggle-password" type="button" aria-label="显示密码" aria-pressed="false">显示</button></span></label>
<button id="submit" type="submit">登录并继续</button><p id="message" role="status"></p><a href="/">返回监控首页</a></form></main>
<script>const target=${JSON.stringify(target).replace(/</g,'\\u003c')};
document.getElementById('toggle-password').addEventListener('click',function(){const input=document.getElementById('password'),show=input.type==='password';input.type=show?'text':'password';this.textContent=show?'隐藏':'显示';this.setAttribute('aria-label',show?'隐藏密码':'显示密码');this.setAttribute('aria-pressed',String(show));input.focus();});
document.getElementById('login').addEventListener('submit',async function(e){
e.preventDefault();const button=document.getElementById('submit'),message=document.getElementById('message');button.disabled=true;message.textContent='正在验证…';
try{const response=await fetch('/api/auth/login',{method:'POST',headers:{'Content-Type':'application/json'},credentials:'same-origin',body:JSON.stringify({username:document.getElementById('username').value,password:document.getElementById('password').value})});
const result=await response.json();if(!response.ok)throw new Error(result.error||'登录失败，请重试');
document.getElementById('password').value='';location.assign(target);
}catch(error){message.textContent=error.message==='Failed to fetch'?'网络请求失败，请重试。':error.message;button.disabled=false;}
});</script></body></html>`;
}
