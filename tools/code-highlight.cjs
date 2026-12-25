'use strict';
const hljs = require('highlight.js/lib/core');
for (const language of ['java', 'python', 'powershell', 'bash', 'javascript', 'json', 'xml', 'css', 'sql']) {
    hljs.registerLanguage(language, require('highlight.js/lib/languages/' + language));
}
const escapeHtml = value => String(value).replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[ch]));
const aliases = { js: 'javascript', sh: 'bash', shell: 'bash', ps1: 'powershell', html: 'xml' };
const labels = {
    java: 'Java', python: 'Python', powershell: 'PowerShell', bash: 'Bash',
    javascript: 'JavaScript', json: 'JSON', xml: 'HTML / XML',
    css: 'CSS', sql: 'SQL', text: 'Văn bản / kết quả'
};
// Kết quả chạy thật của bài đang dựng (content/_runs). build.js nạp trước khi render từng bài.
let runs = {}, used = new Set(), last = null;
function setRuns(data) { runs = data || {}; used = new Set(); last = null; }
const usedRuns = () => Object.fromEntries([...used].map(k => [k, runs[k]]));
const runKey = (code, stdin) => require('crypto').createHash('sha1').update(code.trim() + '\0' + stdin).digest('hex').slice(0, 12);

function renderCode({ text, lang }) {
    const info = (lang || 'text').trim();
    const raw = info.split(/\s+/)[0].toLowerCase();
    let kind = '', attrs = '', note = '';
    if (raw === 'java' || raw === 'python') {
        const typed = /\bin="([^"]*)"/.exec(info);
        const key = runKey(text, typed ? typed[1].split('|').join('\n') + '\n' : '');
        const run = runs[key];
        if (run) last = run;
        if (/\bbad\b/.test(info)) { kind = ' is-bad'; note = ' · cố ý viết sai'; }
        else if (run) {
            note = ' · chạy được';
            if (run.steps && run.steps.length > 2) { used.add(key); attrs = ' data-run="' + key + '"'; }
        }
        if (typed) note += '</span><span class="typed">Bạn gõ: ' + typed[1].split('|').map(s => '<kbd>' + escapeHtml(s) + '</kbd>').join(' ');
    } else if (raw === 'text' && last && (last.compile ?? last.out) === text) {
        kind = last.compile ? ' is-error' : ' is-output';
        note = last.compile ? 'javac báo lỗi, chưa chạy được' : 'Màn hình in ra';
        last = null;
    }
    const language = aliases[raw] || raw;
    const supported = !!hljs.getLanguage(language);
    const code = supported
        ? hljs.highlight(text, { language, ignoreIllegals: true }).value
        : escapeHtml(text);
    const label = labels[language] || 'Văn bản / kết quả';
    const head = kind === ' is-output' || kind === ' is-error' ? note : label + note;
    return '<div class="code-block' + kind + '"' + attrs + '><div class="code-language"><span>' + head +
        '</span></div><pre><code class="hljs language-' + escapeHtml(supported ? language : 'plaintext') +
        '">' + code + '</code></pre></div>\n';
}
function renderInlineCode({ text }) {
    // Code ngắn nằm trong câu vẫn được tô màu; tên file/văn bản giữ màu trung tính.
    const language = /^(?:git|npm|node|javac|javadoc)\s/.test(text) ? 'bash'
        : /(?:[;=(){}]|\b(?:int|long|double|float|boolean|char|String|public|static|null|true|false|new|import)\b)/.test(text)
            ? 'java' : null;
    const content = language
        ? hljs.highlight(text, { language, ignoreIllegals: true }).value
        : escapeHtml(text);
    return '<code class="inline-code">' + content + '</code>';
}
module.exports = { renderCode, renderInlineCode, setRuns, usedRuns };
