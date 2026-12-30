// 三个工作台页面共用设计变量和导航；主题与自定义 CSS 仍由原有设置加载。
// 标签页图标：深蓝底 + 蓝紫粉渐变脉冲线，与深色毛玻璃主题一致；所有页面共用这一处。
export const FAVICON_LINK = `<link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3E%3Cdefs%3E%3ClinearGradient%20id='g'%20x1='0'%20y1='0'%20x2='1'%20y2='1'%3E%3Cstop%20offset='0'%20stop-color='%2338bdf8'/%3E%3Cstop%20offset='.55'%20stop-color='%23818cf8'/%3E%3Cstop%20offset='1'%20stop-color='%23e879f9'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect%20width='64'%20height='64'%20rx='14'%20fill='%23101b2b'/%3E%3Cpolyline%20points='8,34%2022,34%2028,18%2037,48%2043,34%2056,34'%20fill='none'%20stroke='url(%23g)'%20stroke-width='6'%20stroke-linecap='round'%20stroke-linejoin='round'/%3E%3C/svg%3E">`;
// 品牌图标与 favicon 同款：深蓝圆角底 + 蓝紫粉渐变脉冲线。
export const BRAND_MARK = `<span class="brand-mark" aria-hidden="true"><svg viewBox="0 0 64 64"><defs><linearGradient id="brand-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#38bdf8"/><stop offset=".55" stop-color="#818cf8"/><stop offset="1" stop-color="#e879f9"/></linearGradient></defs><rect width="64" height="64" rx="14" fill="#101b2b"/><polyline points="8,34 22,34 28,18 37,48 43,34 56,34" fill="none" stroke="url(#brand-g)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg></span>`;
export const UI_STYLES = String.raw`
:root{--ui-bg:#f6f8fb;--ui-body-bg:radial-gradient(1200px 600px at 80% -10%,#e8f0fe 0,transparent 60%),var(--ui-bg);--ui-surface:#fff;--ui-surface-2:#f8fafc;--ui-input:#fff;--ui-track:#e8eef5;--ui-text:#17233b;--ui-muted:#64748b;--ui-line:#e5eaf1;--ui-input-line:#d7e0ec;--ui-hover-line:#b9cdf3;--ui-accent:#2563eb;--ui-soft:#eff6ff;--ui-good:#16a34a;--ui-good-bg:#f0fdf4;--ui-good-line:#bbf7d0;--ui-bad:#dc2626;--ui-bad-bg:#fef2f2;--ui-bad-line:#fecaca;--ui-warn:#d97706;--ui-badge-bg:#f1f5f9;--ui-badge-text:#475569;--ui-badge-line:#e2e8f0;--ui-glass-filter:none;--ui-nav-bg:rgba(255,255,255,.86);--ui-nav-text:#334155;--ui-nav-muted:#64748b;--ui-nav-line:#e5eaf1;--ui-nav-hover:rgba(37,99,235,.08);--ui-nav-active:linear-gradient(90deg,rgba(37,99,235,.14),rgba(6,182,212,.10));--ui-nav-active-text:#1d4ed8;--ui-btn-bg:rgba(255,255,255,.72);--ui-btn-hover:rgba(37,99,235,.07);--ui-primary:#2563eb;--ui-primary-hover:#1d4ed8;--ui-radius:16px;--ui-shadow:0 1px 2px rgba(15,23,42,.04),0 8px 24px -12px rgba(15,23,42,.08);--ui-font:"Segoe UI","PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif}

*{box-sizing:border-box}
html{scroll-padding-top:100px}
body{margin:0;min-height:100dvh;background:var(--ui-body-bg);background-attachment:fixed;background-repeat:no-repeat;color:var(--ui-text);font:14px/1.6 var(--ui-font);font-variant-numeric:tabular-nums}
button,input,select,textarea{font:inherit}
button,a,input,select,textarea{touch-action:manipulation}
button,a{ -webkit-tap-highlight-color:transparent}
a{color:var(--ui-accent)}
button{cursor:pointer}
button:disabled{opacity:.45;cursor:not-allowed}
button:focus-visible,a:focus-visible,input:focus-visible,textarea:focus-visible,select:focus-visible,summary:focus-visible,[tabindex]:focus-visible{outline:3px solid #6195ed;outline-offset:3px}
.btn:focus-visible,.action-btn:focus-visible,.toggle-btn:focus-visible,.filter-tag:focus-visible,.ui-button:focus-visible{outline:3px solid var(--ui-accent);outline-offset:2px;box-shadow:0 0 0 6px rgba(59,130,246,.28)}
.btn-blue:focus-visible,.btn-primary:focus-visible{outline-color:#f59e0b;box-shadow:0 0 0 6px rgba(245,158,11,.35)}
input[type=checkbox],input[type=radio]{accent-color:var(--ui-accent)}
button:active{filter:brightness(.92)}
[hidden]{display:none!important}
h1,h2,h3,p{overflow-wrap:anywhere}
h1{font-size:26px;line-height:1.3;letter-spacing:-.6px}
h2{font-size:19px;line-height:1.4}
h3{font-size:16px}
.skip-link{position:fixed;top:-80px;left:16px;z-index:10000;background:var(--ui-surface);padding:12px}
.skip-link:focus{top:12px}

.app-nav{backdrop-filter:var(--ui-glass-filter);-webkit-backdrop-filter:var(--ui-glass-filter);position:fixed;inset:0 auto 0 0;width:212px;background:var(--ui-nav-bg);color:var(--ui-nav-text);padding:28px 16px;box-shadow:1px 0 0 var(--ui-nav-line);display:flex;flex-direction:column;z-index:50}
.app-brand{display:flex;align-items:center;gap:10px;color:var(--ui-text);text-decoration:none;font-size:17px;font-weight:700;margin:0 8px 36px}
.brand-mark{display:grid;place-items:center;width:34px;height:34px;border:0;border-radius:10px;overflow:hidden;flex:none;box-shadow:0 6px 16px -6px rgba(59,130,246,.7)}.brand-mark svg{width:100%;height:100%;display:block}
.app-nav nav{display:grid;gap:8px}
.app-nav nav a{display:flex;align-items:center;gap:12px;padding:11px 14px;min-height:44px;border-radius:8px;text-decoration:none;color:inherit}
.app-nav nav a{transition:background .15s,color .15s}
.app-nav nav a:hover{background:var(--ui-nav-hover);color:var(--ui-text)}
.app-nav nav a[aria-current=page]{background:var(--ui-nav-active);color:var(--ui-nav-active-text);box-shadow:inset 0 0 0 1px var(--ui-hover-line)}
.nav-symbol{width:18px;height:18px;flex:none}
.nav-foot{margin-top:auto;padding:16px 10px;font-size:12px;color:var(--ui-nav-muted);border-top:1px solid var(--ui-nav-line)}
.workspace{margin-left:212px;padding:24px 32px 40px;min-width:0}
.app-topbar{position:fixed;inset:0 0 auto 0;height:60px;z-index:50;display:flex;align-items:center;gap:16px;padding:0 32px;background:var(--ui-nav-bg);backdrop-filter:var(--ui-glass-filter);-webkit-backdrop-filter:var(--ui-glass-filter);box-shadow:0 1px 0 var(--ui-nav-line)}
.app-topbar .app-brand{margin:0}
.app-topbar nav{display:flex;gap:6px;margin-left:auto}
.app-topbar nav a{display:flex;align-items:center;gap:8px;padding:8px 14px;min-height:40px;border-radius:10px;text-decoration:none;color:var(--ui-nav-text);font-size:14px;transition:background .15s,color .15s}
.app-topbar nav a:hover{background:var(--ui-nav-hover);color:var(--ui-text)}
.app-topbar nav a[aria-current=page]{background:var(--ui-nav-active);color:var(--ui-nav-active-text);box-shadow:inset 0 0 0 1px var(--ui-hover-line)}
.workspace-top{margin:0;padding:84px 32px 40px;min-width:0}
.flag-wrap{position:relative;display:inline-grid;place-items:center;width:26px;height:19px;flex:none;border-radius:4px;background:var(--ui-badge-bg);border:1px solid var(--ui-badge-line);overflow:hidden;vertical-align:middle}
.flag-wrap img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}
.flag-wrap.flag-failed img{display:none}
.flag-code{font-size:9px;font-weight:700;letter-spacing:.5px;line-height:1;color:var(--ui-badge-text)}
.flag-sm{width:18px;height:13px;border-radius:3px}
.flag-sm .flag-code{font-size:7px}
.chart-box{height:180px}
.chart-box-tall{height:250px}
.chart-fallback{display:none}
body.chart-failed .chart-box,body.chart-failed .chart-box-tall{height:6px}
body.chart-failed .chart-box canvas,body.chart-failed .chart-fallback{display:none}
.container{max-width:1380px;margin:0 auto}
.page-heading{display:flex;justify-content:space-between;align-items:center;gap:16px;margin-bottom:16px}
.page-heading h1{margin:0 0 6px}
.page-heading p,.section-caption{margin:0;color:var(--ui-muted);font-size:13px}
.page-heading .page-tag{font-size:12px;padding:6px 12px;border:1px solid var(--ui-line);border-radius:999px;background:var(--ui-surface);color:var(--ui-muted);white-space:nowrap;box-shadow:var(--ui-shadow)}
.header{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;margin-bottom:14px}
.header h1{margin:0}
.header-actions{display:flex;align-items:center;gap:12px;flex-wrap:wrap}

.btn,.toggle-btn,.filter-tag,.ui-button{min-height:40px;border:1px solid var(--ui-line);border-radius:10px;background:var(--ui-btn-bg);color:var(--ui-text);display:inline-flex;transition:border-color .15s,background .15s,color .15s;align-items:center;justify-content:center;gap:6px;padding:8px 12px;text-decoration:none;font-size:13px;font-weight:550;line-height:1.4;cursor:pointer;white-space:nowrap}
.btn svg,.ui-button svg{width:14px;height:14px;flex:none}
.btn-blue,.btn-primary{background:var(--ui-primary);border-color:transparent;color:#fff;font-weight:600;box-shadow:0 4px 14px -8px rgba(37,99,235,.65)}
.btn-blue:hover,.btn-primary:hover{background:var(--ui-primary-hover);border-color:transparent}
.btn-green,.btn-red,.btn-gray{background:var(--ui-btn-bg);color:var(--ui-muted)}
.btn-green:hover{color:var(--ui-good);background:var(--ui-good-bg);border-color:var(--ui-good-line)}
.btn-red{color:var(--ui-bad);border-color:var(--ui-bad-line)}
.btn-red:hover{background:var(--ui-bad-bg);border-color:var(--ui-bad)}
.btn:hover,.toggle-btn:hover,.filter-tag:hover{border-color:var(--ui-hover-line);background:var(--ui-btn-hover)}
.btn-blue:hover,.btn-primary:hover{background:var(--ui-primary-hover)}
.action-btn{min-height:34px;padding:6px 10px;font-size:12.5px;border-radius:9px;color:var(--ui-muted)}
.action-btn:hover{color:var(--ui-text)}
.action-main{background:var(--ui-soft);border-color:var(--ui-hover-line);color:var(--ui-text)}
.action-main:hover{color:var(--ui-accent);border-color:var(--ui-accent)}
.action-install:hover{color:var(--ui-good);background:var(--ui-good-bg);border-color:var(--ui-good-line)}
.action-delete{color:var(--ui-bad);border-color:var(--ui-bad-line);background:transparent}
.action-delete:hover{color:var(--ui-bad);background:var(--ui-bad-bg);border-color:var(--ui-bad)}
.view-controls{display:flex;gap:4px;padding:4px;border:1px solid var(--ui-line);background:var(--ui-surface-2);border-radius:12px}
.toggle-btn{background:transparent;border-color:transparent;white-space:nowrap}
.toggle-btn.active{background:var(--ui-surface);color:var(--ui-accent);border-color:transparent;box-shadow:0 1px 3px rgba(15,23,42,.12)}
.view-panel{display:none}
.view-panel.active{display:block}
.node-tools{display:flex;gap:12px;flex-wrap:wrap;align-items:end;margin:14px 0 10px}
.node-tools label{display:grid;gap:5px;color:var(--ui-muted);font-size:12px}
.node-tools .search-field{flex:1;min-width:180px;max-width:360px}
input:not([type=checkbox]):not([type=file]):not([type=hidden]),select,textarea{min-width:0;max-width:100%;border:1px solid var(--ui-input-line);border-radius:10px;padding:10px 12px;background:var(--ui-input);color:var(--ui-text);transition:border-color .15s,box-shadow .15s}
input:not([type=checkbox]):focus,select:focus,textarea:focus{border-color:#93b8f8;box-shadow:0 0 0 3px rgba(59,130,246,.16);outline:none}
input[readonly]{background:var(--ui-bg)}
.filter-bar{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px}
.filter-bar:empty,.card-badges:empty,.results-meta:empty{display:none}
.filter-tag{min-height:36px;font-size:12px}
.filter-tag{border-radius:999px}
.filter-tag.active{background:var(--ui-soft);color:var(--ui-accent);border-color:var(--ui-hover-line)}
.results-meta{font-size:12px;color:var(--ui-muted);margin:4px 0 10px}

.global-stats{background:var(--ui-surface);backdrop-filter:var(--ui-glass-filter);-webkit-backdrop-filter:var(--ui-glass-filter);border:1px solid var(--ui-line);border-radius:var(--ui-radius);box-shadow:var(--ui-shadow);padding:14px 4px;display:flex;flex-direction:column;gap:10px;margin-bottom:14px}
.stats-row{display:flex;align-items:stretch}
.g-item{flex:1;min-width:0;padding:0 20px;border-right:1px solid var(--ui-line)}
.g-item:last-child{border-right:0}
.g-val{font-size:26px;font-weight:700;letter-spacing:-.5px;line-height:1.35;margin:4px 0;overflow-wrap:anywhere}
.g-label{font-size:12px;color:var(--ui-muted)}
.g-sub{font-size:12px;color:var(--ui-muted)}
.metric-unit{font-size:12px;font-weight:400;color:var(--ui-muted);margin-left:6px}
.metric-pair{display:grid;gap:4px;font-size:20px}
.metric-pair small{font-size:11px;font-weight:400;color:var(--ui-muted);display:inline-block;min-width:28px}
.asset-details{padding:12px 20px 0;border-top:1px solid var(--ui-line)}
.asset-details summary{cursor:pointer;font-size:12px;color:var(--ui-muted);min-height:28px}
.asset-details .stats-row{padding:16px 0 4px}
.asset-details .g-item{padding-left:0}
.asset-details .g-val{font-size:18px}
.asset-details .ui-button{font-size:12px;min-height:32px;margin-left:12px}
.group-header{display:flex;align-items:center;gap:12px;font-size:15px;font-weight:700;margin:18px 0 12px}
.group-header:after{content:'';flex:1;height:1px;background:var(--ui-line)}
.grid-container{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px;align-items:stretch}
.vps-card{display:flex;gap:20px;height:100%;padding:20px;background:var(--ui-surface);border:1px solid var(--ui-line);border-radius:var(--ui-radius);box-shadow:var(--ui-shadow);text-decoration:none;color:inherit;min-width:0;transition:border-color .15s,box-shadow .15s,transform .15s}
.vps-card:hover{border-color:var(--ui-hover-line);box-shadow:0 2px 4px rgba(15,23,42,.05),0 16px 32px -16px rgba(15,23,42,.16);transform:translateY(-1px)}
.card-left{flex:1.2;min-width:0}
.card-right{flex:1;min-width:0;border-left:1px solid var(--ui-line);padding-left:20px}
.card-title{display:flex;align-items:flex-start;gap:6px;min-width:0;margin-bottom:8px;text-align:left;text-indent:0}
.card-title .status-dot{margin-top:7px}
.card-title .flag-wrap{margin-top:2px}
.card-title-text{flex:1 1 auto;font-size:16px;font-weight:650;line-height:1.35;min-width:0;white-space:normal;overflow-wrap:anywhere;text-align:left;text-indent:0}
.detail-title{display:flex;align-items:flex-start;gap:10px;font-size:24px;font-weight:700;line-height:1.35;margin-bottom:20px;text-align:left;text-indent:0}
.detail-title .flag-wrap{margin-top:6px}
.detail-title .status-label{margin-top:6px}
.detail-title-text{flex:1 1 auto;min-width:0;white-space:normal;overflow-wrap:anywhere;text-align:left;text-indent:0}
.card-meta{font-size:12px;color:var(--ui-muted);margin-bottom:4px}
.card-badges{display:flex;gap:6px;flex-wrap:wrap;margin:10px 0}
.badge{padding:2px 8px;border-radius:999px;font-size:11px;background:var(--ui-badge-bg);color:var(--ui-badge-text);border:1px solid var(--ui-badge-line)}
.status-dot{width:8px;height:8px;border-radius:50%;display:inline-block;flex:none}
.status-label{display:inline-flex;align-items:center;gap:6px;font-size:12px;font-weight:600;color:var(--ui-good);background:var(--ui-good-bg);border:1px solid var(--ui-good-line);border-radius:999px;padding:2px 9px;white-space:nowrap}
.status-label.offline{color:var(--ui-bad);background:var(--ui-bad-bg);border-color:var(--ui-bad-line)}
.status-dot{box-shadow:0 0 0 3px rgba(22,163,74,.15)}
.ping-box{font-size:12px;display:grid;grid-template-columns:1fr 1fr;gap:7px 14px;padding-top:12px;margin-top:12px;border-top:1px solid var(--ui-line)}
.ping-box>span{display:flex;justify-content:space-between;gap:5px}
.ping-caption{grid-column:1/-1;color:var(--ui-muted);font-size:11px}
.ping-good{color:var(--ui-good)}
.ping-warn{color:var(--ui-warn)}
.ping-bad{color:var(--ui-bad)}
.ping-muted{color:var(--ui-muted)}
.stat-group{margin-bottom:14px}
.stat-header{display:flex;justify-content:space-between;gap:8px;font-size:12px;margin-bottom:6px}
.stat-bar-full,.stat-bar{height:8px;background:var(--ui-track);border-radius:999px;overflow:hidden}
.stat-bar-full>div,.stat-bar>div{height:100%;border-radius:inherit;transition:width .4s ease,background-color .3s ease}
.bar-good{background:var(--ui-good)}
.bar-warn{background:var(--ui-warn)}
.bar-bad{background:var(--ui-bad)}
.stat-subtext{font-size:11px;color:var(--ui-muted);margin-top:5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.os-text{font-size:12px;color:var(--ui-muted)}
#view-table .custom-table{table-layout:fixed;min-width:1180px}
#view-table th,#view-table td{padding:12px;overflow:hidden;vertical-align:middle}
#view-table td.cell-name{overflow:visible}
#view-table th:nth-child(1),#view-table td:nth-child(1){width:92px}
#view-table th:nth-child(2),#view-table td:nth-child(2){width:200px}
#view-table th:nth-child(3),#view-table td:nth-child(3){width:58px}
#view-table th:nth-child(4),#view-table td:nth-child(4){width:176px}
#view-table th:nth-child(5),#view-table td:nth-child(5),#view-table th:nth-child(6),#view-table td:nth-child(6),#view-table th:nth-child(7),#view-table td:nth-child(7){width:122px}
#view-table th:nth-child(8),#view-table td:nth-child(8){width:158px}
#view-table th:nth-child(9),#view-table td:nth-child(9),#view-table th:nth-child(10),#view-table td:nth-child(10){width:108px}
#view-table th:nth-child(11),#view-table td:nth-child(11){width:100px}
.cell-name{text-align:left;text-indent:0;overflow-wrap:anywhere}
.cell-name a{display:block;white-space:normal;overflow-wrap:anywhere;text-align:left;text-indent:0;line-height:1.45}
.cell-os .os-text{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}

.table-responsive{max-width:100%;overflow-x:auto;border:1px solid var(--ui-line);border-radius:var(--ui-radius);box-shadow:var(--ui-shadow)}
.custom-table,.node-table{width:100%;border-collapse:collapse;text-align:left;font-size:13px;background:var(--ui-surface)}
th,td{padding:14px 16px;border-bottom:1px solid var(--ui-line);vertical-align:middle}
th{font-size:12px;font-weight:600;background:var(--ui-surface-2);color:var(--ui-muted);white-space:nowrap}
th[data-sort]{cursor:pointer;user-select:none}
th[data-sort]:hover,th[data-sort]:focus-visible{color:var(--ui-text);outline:none}
th[data-sort] .sort-arrow{display:inline-block;margin-left:5px;font-size:10px;color:var(--ui-muted);opacity:.55;transition:opacity .15s,color .15s}
th[data-sort]:hover .sort-arrow{opacity:1}
th[data-dir] {color:var(--ui-accent)}
th[data-dir] .sort-arrow{opacity:1;color:var(--ui-accent);font-size:11px}
th[data-dir=asc] .sort-arrow:before{content:'▲'}
th[data-dir=desc] .sort-arrow:before{content:'▼'}
th:not([data-dir]) .sort-arrow:before{content:'↕'}
tr:last-child td{border-bottom:0}
tbody tr:hover{background:var(--ui-soft)}
tr.row-offline td:not(:first-child){filter:saturate(.3);opacity:.68}
.last-data{display:block;margin-top:2px;font-size:11px;color:var(--ui-bad);white-space:nowrap}
.empty-state{padding:32px 20px;border:1px dashed var(--ui-hover-line);border-radius:12px;color:var(--ui-muted);text-align:center}
.empty-state strong{display:block;color:var(--ui-text);margin-bottom:8px}
#map-container{position:relative;height:420px;border:1px solid var(--ui-line);border-radius:12px;background:var(--ui-surface-2);z-index:1;overflow:hidden}
#map-container:not(.map-ready):before{content:'地图加载中…';position:absolute;inset:0;display:grid;place-items:center;color:var(--ui-muted);font-size:13px;background:repeating-linear-gradient(45deg,transparent 0 18px,var(--ui-soft) 18px 36px);z-index:500;pointer-events:none}
.map-fallback{display:none}
#map-container.map-failed{height:auto;min-height:0}
#map-container.map-failed .map-fallback{display:block;padding:18px}
.map-fallback-title{font-size:13px;font-weight:600;margin-bottom:12px;color:var(--ui-muted)}
.map-region-list{display:flex;flex-wrap:wrap;gap:8px}
.map-region{display:inline-flex;align-items:center;gap:7px;padding:7px 12px;border:1px solid var(--ui-line);border-radius:999px;background:var(--ui-surface-2);font-size:13px}
.map-region b{color:var(--ui-accent)}
.custom-map-badge div{display:grid;place-items:center;background:#245ac2;color:white;border:2px solid white;border-radius:50%;width:24px;height:24px;font-size:11px}

.card,.header-card,.chart-card{background:var(--ui-surface);border:1px solid var(--ui-line);border-radius:var(--ui-radius);box-shadow:var(--ui-shadow);padding:24px;margin-bottom:24px;min-width:0}
.card h2{margin:0 0 8px}
.section-head{display:flex;justify-content:space-between;gap:16px;align-items:center;margin-bottom:20px}
.node-create{display:flex;align-items:end;gap:12px;flex-wrap:wrap;margin:20px 0}
.node-create label{display:grid;gap:5px;font-size:12px;color:var(--ui-muted)}
.node-create input{width:230px}
.node-actions{display:flex;flex-wrap:nowrap;gap:6px;align-items:center}
.install-actions{display:contents}
.agent-command textarea{display:block;width:100%;box-sizing:border-box;resize:vertical;min-height:90px;max-height:220px;margin:8px 0;padding:10px;border:1px solid var(--ui-line);border-radius:7px;background:var(--ui-surface);color:var(--ui-text);font:13px/1.6 Consolas,monospace;overflow-wrap:anywhere;white-space:pre-wrap}
.agent-command label{margin-top:20px}
.agent-command .actions{display:flex;justify-content:flex-end;margin-top:16px}
.node-table th,.node-table td{padding:11px 14px}
.node-table td:nth-child(1){font-weight:600;min-width:120px}
.node-table td:last-child{width:424px;min-width:424px}
.node-table td:nth-child(2),.node-table td:nth-child(4){white-space:nowrap}
.node-table .badge{display:inline-block;max-width:168px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;vertical-align:middle}
.node-table td:nth-child(1){white-space:normal;overflow-wrap:anywhere;text-align:left;text-indent:0;line-height:1.45;max-width:230px;vertical-align:middle}
.node-table td{vertical-align:middle}
.admin-search{display:grid;gap:6px;max-width:400px;color:var(--ui-muted);font-size:12px;margin:16px 0}
.inline-feedback{background:var(--ui-bad-bg);border:1px solid var(--ui-bad-line);color:var(--ui-bad);padding:12px 16px;border-radius:8px}
.inline-feedback.is-success{background:var(--ui-good-bg);border-color:var(--ui-good-line);color:var(--ui-good)}
.setting-notice{background:var(--ui-soft);padding:12px;border:1px solid var(--ui-line);border-radius:8px}
.settings-grid{display:grid;grid-template-columns:1fr 1fr;gap:28px;margin-top:24px}
.settings-grid>div{min-width:0}
.form-group{display:flex;flex-direction:column;gap:6px;margin-bottom:20px}
.form-group label,.modal label{font-weight:600;font-size:13px}
.form-group small{font-size:12px;line-height:1.5}
.form-group textarea{font-family:Consolas,monospace;font-size:12px;resize:vertical}
.checkbox-group{display:flex;align-items:start;gap:10px;margin-bottom:12px}
.checkbox-group input{width:18px;height:18px;margin-top:4px;flex:none}
.form-hint{font-size:12px;line-height:1.55;color:var(--ui-muted)}
.form-hint code{font-family:Consolas,monospace;font-size:11.5px}
.settings-heading{cursor:pointer;list-style:none;display:flex;justify-content:space-between;align-items:center;gap:16px}
.settings-heading::-webkit-details-marker{display:none}
.settings-heading:after{content:'展开设置 +';white-space:nowrap;color:var(--ui-accent);font-size:13px}
details[open]>.settings-heading:after{content:'收起设置 −'}
.settings-save{position:sticky;bottom:12px;padding:12px;background:var(--ui-surface);backdrop-filter:var(--ui-glass-filter);-webkit-backdrop-filter:var(--ui-glass-filter);border:1px solid var(--ui-line);border-radius:10px;display:flex;align-items:center;justify-content:space-between;gap:12px;z-index:5}
.settings-save p{margin:0;font-size:12px;color:var(--ui-muted)}
.detail-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px;margin-bottom:24px}
.detail-grid .chart-card{margin:0}
.chart-full{grid-column:1/-1}
.chart-card canvas{max-width:100%}
.detail-facts{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:20px}
.stat-label{font-size:12px;color:var(--ui-muted);margin-bottom:5px}
.stat-val{font-weight:600;overflow-wrap:anywhere}
.data-notice{color:var(--ui-muted);font-size:12px;display:flex;flex-wrap:wrap;gap:12px;align-items:center;margin:12px 0 20px}

.modal{display:none;position:fixed;inset:0;background:rgba(15,23,42,.45);backdrop-filter:blur(3px);z-index:1000;overflow:auto;padding:20px}
.modal-content{width:min(100%,520px);max-height:90dvh;margin:20px auto;background:var(--ui-surface);backdrop-filter:var(--ui-glass-filter);-webkit-backdrop-filter:var(--ui-glass-filter);color:var(--ui-text);border:1px solid var(--ui-line);border-radius:18px;box-shadow:0 24px 64px -16px rgba(15,23,42,.35);padding:24px;overflow:auto}
.modal-content.modal-edit{display:flex;flex-direction:column;padding:0;overflow:hidden;max-height:90dvh}
.modal-head{flex:none;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:18px 24px 12px;border-bottom:1px solid var(--ui-line)}
.modal-head h3{margin:0;min-width:0;overflow-wrap:anywhere}
.modal-close{flex:none;width:44px;height:44px;min-height:44px;display:inline-flex;align-items:center;justify-content:center;border:1px solid var(--ui-line);border-radius:10px;background:var(--ui-btn-bg);color:var(--ui-muted);font-size:20px;line-height:1;cursor:pointer}
.modal-close:hover{color:var(--ui-text);border-color:var(--ui-hover-line);background:var(--ui-btn-hover)}
.modal-body{flex:1 1 auto;min-height:0;overflow-y:auto;padding:16px 24px 4px}
.modal-foot{flex:none;display:flex;justify-content:flex-end;gap:8px;padding:14px 24px;border-top:1px solid var(--ui-line);background:var(--ui-surface)}
.modal label{display:block;margin-bottom:5px}
.modal input,.modal select{width:100%;margin-bottom:14px}
.theme2,.theme4,.theme5,.theme6,.theme8{color-scheme:dark;--ui-shadow:0 1px 2px rgba(0,0,0,.35),0 18px 40px -18px rgba(0,0,0,.65),inset 0 1px 0 rgba(190,214,255,.08);--ui-bg:#0b1220;--ui-body-bg:radial-gradient(900px 520px at 12% -8%,rgba(59,130,246,.34) 0,transparent 58%),radial-gradient(820px 500px at 88% 0,rgba(139,92,246,.28) 0,transparent 56%),radial-gradient(760px 560px at 55% 112%,rgba(236,72,153,.14) 0,transparent 60%),linear-gradient(160deg,#0d1628 0,#0b1220 52%,#0a0f1c 100%);--ui-surface:rgba(23,32,51,.72);--ui-surface-2:rgba(30,42,66,.66);--ui-input:rgba(13,22,40,.72);--ui-track:rgba(148,184,255,.16);--ui-text:#e6eef9;--ui-muted:#9db1c9;--ui-line:rgba(148,184,255,.18);--ui-input-line:rgba(148,184,255,.26);--ui-hover-line:rgba(148,184,255,.48);--ui-soft:rgba(59,130,246,.18);--ui-accent:#8ab8ff;--ui-good:#4ade80;--ui-good-bg:rgba(34,197,94,.14);--ui-good-line:rgba(74,222,128,.38);--ui-bad:#f87171;--ui-bad-bg:rgba(239,68,68,.14);--ui-bad-line:rgba(248,113,113,.4);--ui-warn:#fbbf24;--ui-badge-bg:rgba(148,184,255,.12);--ui-badge-text:#b9cbe2;--ui-badge-line:rgba(148,184,255,.22);--ui-glass-filter:blur(16px) saturate(1.35);--ui-nav-bg:linear-gradient(180deg,rgba(13,24,44,.78),rgba(10,18,34,.72));--ui-nav-text:#c7d5e6;--ui-nav-muted:#9cb0c9;--ui-nav-line:rgba(148,184,255,.16);--ui-nav-hover:rgba(148,184,255,.12);--ui-nav-active:linear-gradient(90deg,rgba(59,130,246,.32),rgba(6,182,212,.18));--ui-nav-active-text:#fff;--ui-btn-bg:rgba(148,184,255,.07);--ui-btn-hover:rgba(148,184,255,.14);--ui-primary:#2f6df0;--ui-primary-hover:#3b82f6}
.theme2 .vps-card,.theme4 .vps-card,.theme5 .vps-card,.theme6 .vps-card,.theme8 .vps-card,.theme2 .card,.theme4 .card,.theme5 .card,.theme6 .card,.theme8 .card,.theme2 .header-card,.theme4 .header-card,.theme5 .header-card,.theme6 .header-card,.theme8 .header-card,.theme2 .chart-card,.theme4 .chart-card,.theme5 .chart-card,.theme6 .chart-card,.theme8 .chart-card{box-shadow:var(--ui-shadow)}
.theme1 .action-btn{color:#475569}
.theme1 .action-main{color:var(--ui-text)}
.theme1 .action-install{color:#15803d}
.theme1 .action-delete{color:#b91c1c}
.theme1 .btn-green{color:#15803d}
.theme1 .btn-gray{color:#475569}
.theme2 .toggle-btn.active,.theme4 .toggle-btn.active,.theme5 .toggle-btn.active,.theme6 .toggle-btn.active,.theme8 .toggle-btn.active{background:rgba(59,130,246,.28);color:#dbeafe}

@media(max-width:1100px){.app-nav{width:176px;padding:24px 12px}
.workspace{margin-left:176px;padding:24px}
.grid-container{grid-template-columns:1fr}
.g-val{font-size:20px}
.detail-facts{grid-template-columns:repeat(2,minmax(0,1fr))}
.settings-grid{gap:20px}
}

@media(max-width:800px){.app-nav{position:sticky;inset:auto;top:0;width:100%;padding:10px 16px;display:flex;flex-direction:row;align-items:center;gap:14px}
.app-brand{margin:0;font-size:14px;white-space:nowrap}
.app-nav nav{display:flex;gap:4px;margin-left:auto}
.app-nav nav a{padding:10px;font-size:13px}
.nav-symbol,.nav-foot{display:none}
.workspace{margin:0;padding:24px 20px}
.workspace-top{padding:76px 20px 32px}
.app-topbar{padding:0 20px}
.settings-grid{grid-template-columns:1fr}
.detail-grid{gap:16px}
.stats-row .g-item{padding:0 14px}
.page-heading{align-items:start}
.node-table,.node-table tbody,.node-table tr,.node-table td{display:block}
.node-table thead{display:none}
.node-table tr{padding:16px;border-bottom:1px solid var(--ui-line)}
.node-table tr:last-child{border:0}
.node-table td{border:0;padding:4px 0;min-width:0!important}
.node-table td[data-label]:before{content:attr(data-label);display:inline-block;width:64px;color:var(--ui-muted);font-size:12px;font-weight:400}
.node-table td:nth-child(1):before{display:block;width:auto;margin-bottom:2px}
.node-table td:nth-child(1){text-align:left;text-indent:0;overflow-wrap:anywhere}
.node-table td:last-child{margin-top:12px}
.node-table td:last-child:before{display:none}
.node-table .btn{min-height:44px}
.node-actions{flex-wrap:wrap}
.node-table td:last-child{width:auto;min-width:0!important}
.node-table td:nth-child(1){max-width:none;white-space:normal}
.node-actions .action-btn{min-height:44px;padding:8px 12px}
.btn,.action-btn,.toggle-btn,.filter-tag,.ui-button{min-height:44px}
.app-nav nav a,.app-topbar nav a{min-height:44px}
.card{padding:20px}
.modal{padding:12px}
.modal-content{max-height:88dvh;margin:12px auto}
.settings-save{bottom:8px}
}

@media(max-width:540px){.app-topbar{height:52px;padding:0 14px;gap:8px}
.app-topbar .brand-mark{width:26px;height:26px}
.app-topbar .app-brand{font-size:15px}
.app-topbar nav a{padding:7px 10px;min-height:44px;font-size:13px;white-space:nowrap}
.app-topbar .nav-symbol{display:none}
.workspace-top{padding:62px 12px 28px}
.header{margin-bottom:8px;gap:8px}
.header h1{font-size:20px}
.header .section-caption{display:none}
.header-actions{width:100%}
.view-controls{width:100%}
.toggle-btn{flex:1;padding:6px;min-height:44px}
.node-tools{flex-wrap:nowrap;gap:8px;margin:8px 0 6px}
.node-tools label{font-size:11px;gap:3px}
.node-tools .search-field{flex:1;min-width:0;max-width:none}
.node-tools select{min-height:40px;padding:8px}
.node-tools input{padding:8px 10px}
.filter-bar{gap:6px;margin-bottom:6px}
.filter-tag{min-height:44px;padding:5px 9px}
.results-meta{margin:2px 0 6px;font-size:11px}
.group-header{margin:10px 0 8px;font-size:14px}
.asset-details{padding:8px 14px 0}
.asset-details summary{min-height:24px}
.app-nav{flex-wrap:wrap;gap:6px;padding:10px 16px}
.app-brand{width:100%;margin-bottom:2px}
.app-nav nav{margin:0;width:100%;justify-content:space-between}
.app-nav nav a{flex:1;justify-content:center;padding:8px}
.brand-mark{width:26px;height:26px}
.workspace{padding:14px 12px 28px}
.page-heading{margin-bottom:10px}
.page-heading h1,h1{font-size:23px}
.page-tag{display:none}
.header-actions{width:100%}
.view-controls{width:100%}
.toggle-btn{flex:1;padding:8px}
.global-stats{padding:10px 0;gap:6px;margin-bottom:10px}
.stats-row{display:grid;grid-template-columns:1fr 1fr;row-gap:10px}
.stats-row .g-item{padding:0 14px;border-right:0}
.g-val{font-size:17px;margin:2px 0}
.primary-row .g-item:first-child{grid-column:1/-1;display:grid;grid-template-columns:1fr auto;gap:0 12px;align-items:center;border-bottom:1px solid var(--ui-line);padding-bottom:8px}
.primary-row .g-item:first-child .g-val{grid-column:2;grid-row:1/3;font-size:28px}
.metric-pair{font-size:15px;gap:2px}
.asset-details .stats-row{grid-template-columns:1fr}
.g-sub{font-size:11px}
.vps-card{flex-direction:column;gap:16px;padding:18px}
.card-right{border-left:0;border-top:1px solid var(--ui-line);padding:16px 0 0}
.ping-box{grid-template-columns:repeat(2,1fr)}
.card-title-text{font-size:17px}
.detail-grid{grid-template-columns:1fr}
.chart-full{grid-column:auto}
.header-card,.chart-card{padding:18px!important}
.detail-facts{gap:14px}
.node-create label,.node-create input,.node-create .btn{width:100%}
.node-create label{flex:1 1 100%}
.section-head{align-items:start}
.card{padding:16px}
.settings-heading:after{font-size:12px}
.settings-save p{max-width:45%}
input:not([type=checkbox]),select,textarea{font-size:16px}
.form-group textarea{font-size:14px}
.btn,.ui-button{min-height:44px}
#map-container{height:320px}
#map-container.map-failed{height:auto}
.custom-table{min-width:760px}
.settings-grid{gap:8px}
.modal-content{padding:18px}
.modal-content.modal-edit{padding:0;max-height:88dvh}
.modal-head{padding:14px 18px 10px}
.modal-body{padding:14px 18px 2px}
.modal-foot{padding:12px 18px}
.modal-foot .btn,.modal-foot .ui-button{min-height:44px}
.chart-card>div:first-child{flex-wrap:wrap;gap:8px}
}

@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation:none!important;transition:none!important;scroll-behavior:auto!important}
}

`;

export function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}

// 国旗固定尺寸容器：图片加载失败时显示地区代码徽标，alt 为空不撑布局。
export function flagHtml(countryCode, small = false) {
  const code = String(countryCode || 'xx').toLowerCase();
  const flagCode = code === 'tw' ? 'cn' : code;
  const label = escapeHtml(code.toUpperCase());
  if (flagCode === 'xx' || !/^[a-z]{2}$/.test(flagCode)) return `<span class="flag-wrap${small ? ' flag-sm' : ''}" title="${label}"><span class="flag-code">${label}</span></span>`;
  return `<span class="flag-wrap${small ? ' flag-sm' : ''}" title="${label}"><span class="flag-code">${label}</span><img src="https://flagcdn.com/24x18/${flagCode}.png" alt="" loading="lazy" onerror="this.parentNode.classList.add('flag-failed')"></span>`;
}

// 公开前台顶部栏（毛玻璃）；后台仍用左侧栏 navigationHtml，两者共用设计变量。
export function topbarHtml(adminPath, active, showAdmin = true, siteTitle = '') {
  const brand = escapeHtml(String(siteTitle || '').trim() || 'CF Monitor');
  const icon = '<svg class="nav-symbol" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 10h18M9 10v10"/></svg>';
  return `<a class="skip-link" href="#workspace">跳到主要内容</a><header class="app-topbar"><a class="app-brand" href="/">${BRAND_MARK}${brand}</a><nav aria-label="主导航"><a href="/" ${active === 'overview' ? 'aria-current="page"' : ''}>${icon}监控概览</a>${showAdmin ? `<a href="${escapeHtml(adminPath)}#nodes" ${active === 'admin' ? 'aria-current="page"' : ''}>${icon}管理后台</a>` : ''}</nav></header>`;
}

export function navigationHtml(adminPath, active, showAdmin = true, siteTitle = '') {
  const brand = escapeHtml(String(siteTitle || '').trim() || 'CF Monitor');
  const icon = '<svg class="nav-symbol" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 10h18M9 10v10"/></svg>';
  return `<a class="skip-link" href="#workspace">跳到主要内容</a><aside class="app-nav"><a class="app-brand" href="/">${BRAND_MARK}${brand}</a><nav aria-label="主导航"><a href="/" ${active === 'overview' ? 'aria-current="page"' : ''}>${icon}监控概览</a>${showAdmin ? `<a href="${escapeHtml(adminPath)}#nodes" ${active === 'admin' ? 'aria-current="page"' : ''}>${icon}管理后台</a>` : ''}</nav><div class="nav-foot">服务器监控工作台<br>节点 · 指标 · 终端</div></aside>`;
}

// 所有页面共享的键盘操作：设置深链接、表单标签以及原生弹窗焦点管理。
export const UI_CLIENT_JS = String.raw`
(function(){
  // 国旗图片失败兜底：含 4 秒局部刷新后新插入的图片（error 可能早于插入触发）。
  function markFlag(img){if(img&&img.parentNode&&img.parentNode.classList.contains('flag-wrap'))img.parentNode.classList.add('flag-failed');}
  document.addEventListener('error',function(e){if(e.target&&e.target.tagName==='IMG')markFlag(e.target);},true);
  function scanFlags(){document.querySelectorAll('.flag-wrap img').forEach(function(img){if(img.complete&&img.naturalWidth===0)markFlag(img);});}
  scanFlags();setInterval(scanFlags,2000);
  function openSettings(){if(location.hash==='#settings'){var el=document.getElementById('settings');if(el){el.open=true;el.scrollIntoView();}}}
  window.addEventListener('hashchange',openSettings);openSettings();
  document.querySelectorAll('.form-group').forEach(function(group){var label=group.querySelector('label'),input=group.querySelector('input[id],select[id],textarea[id]');if(label&&input)label.htmlFor=input.id;});
  var previous=null,active=null;
  document.querySelectorAll('.modal').forEach(function(modal){
    modal.setAttribute('role','dialog');modal.setAttribute('aria-modal','true');
    var title=modal.querySelector('h3');if(title){if(!title.id)title.id=modal.id+'-title';modal.setAttribute('aria-labelledby',title.id);}
    new MutationObserver(function(){var visible=getComputedStyle(modal).display!=='none';if(visible&&active!==modal){previous=document.activeElement;active=modal;var first=modal.querySelector('[autofocus]')||modal.querySelector('button,input:not([type=hidden]),select,textarea,a');if(first)first.focus();}else if(!visible&&active===modal){active=null;if(previous&&previous.isConnected)previous.focus();}}).observe(modal,{attributes:true,attributeFilter:['style','class']});
  });
  document.addEventListener('keydown',function(e){if(!active)return;var items=Array.from(active.querySelectorAll('button:not(:disabled),input:not([type=hidden]),select,textarea,a[href]')).filter(function(el){return el.getClientRects().length;});if(e.key==='Escape'){var cancel=active.querySelector('#modal-cancel,#btn-output-close,[data-modal-close],[onclick*="closeModal"],[onclick*="closeRankModal"],[onclick*="closeWelcomePopup"]');if(cancel)cancel.click();}if(e.key==='Tab'&&items.length){var first=items[0],last=items[items.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}}});
})();
`;
