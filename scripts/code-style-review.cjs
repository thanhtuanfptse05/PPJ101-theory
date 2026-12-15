const fs = require('fs'), path = require('path'), os = require('os');
const { execFileSync } = require('child_process');
const { pathToFileURL } = require('url');
const root = path.join(__dirname, '..');
const temp = path.join(os.tmpdir(), 'ppj101-code-style-review');
fs.mkdirSync(temp, { recursive: true });
const browser = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const html = fs.readFileSync(path.join(root, 'dist/bai/v1-5-1.html'), 'utf8');
const examples = [...html.matchAll(/<section class="box box-example">[\s\S]*?<\/section>/g)].slice(0, 2).map(m => m[0]).join('\n');
const styles = [...html.matchAll(/<link rel="stylesheet" href="([^"]+)">/g)].map(m => m[1].replace('../', ''));
for (const theme of ['light', 'dark', 'mobile']) {
    let page = '<!doctype html><html lang="vi" data-theme="' + (theme === 'mobile' ? 'light' : theme) + '"><meta charset="utf-8">' +
        styles.map(href => '<link rel="stylesheet" href="http://127.0.0.1:8765/' + href + '">').join('') +
        '<style>body{padding:24px}.lesson{max-width:1100px}h2{margin:0 0 16px;border:0;padding:0}</style>' +
        '<main class="lesson"><h2>Ví dụ giải mẫu theo dạng</h2>' + examples + '</main></html>';
    if (theme === 'mobile') {
        const embedded = page.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
        page = '<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#cbd5e1}iframe{display:block;border:0;width:390px;height:1400px}</style><iframe srcdoc="' + embedded + '"></iframe>';
    }
    const file = path.join(temp, theme + '.html'), png = path.join(temp, theme + '.png');
    fs.writeFileSync(file, page, 'utf8');
    execFileSync(browser, ['--headless=new', '--disable-gpu', '--no-first-run', '--no-sandbox', '--hide-scrollbars',
        '--user-data-dir=' + path.join(temp, 'profile-' + process.pid), '--window-size=' + (theme === 'mobile' ? '500,1400' : '1280,1500'),
        '--virtual-time-budget=1500', '--screenshot=' + png, pathToFileURL(file).href],
        { stdio: 'pipe', timeout: 30000, windowsHide: true });
    console.log(png);
}
