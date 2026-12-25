'use strict';
const fs = require('fs');
const path = require('path');
const prettier = require('prettier');
const javaPlugin = require('prettier-plugin-java');
const course = require('../content/_course.js');
const ROOT = path.join(__dirname, '..');
const FENCE = String.fromCharCode(96).repeat(3);
const cache = new Map();

// Lexer giữ nguyên literal, comment và toán tử ghép. Dùng để chứng minh formatter
// chỉ thay khoảng trắng, kể cả các ví dụ cố ý có lỗi biên dịch.
function javaTokens(code) {
    const tokens = [];
    const re = /(?<space>\s+)|(?<comment>\/\/[^\r\n]*|\/\*[\s\S]*?(?:\*\/|$))|(?<literal>"""[\s\S]*?(?:"""|$)|"(?:\\[\s\S]|[^"\\\r\n])*(?:"|(?=\r?\n)|$)|'(?:\\[\s\S]|[^'\\\r\n])*(?:'|(?=\r?\n)|$))|(?<word>[$_\p{L}][$_\p{L}\p{M}\p{N}]*|(?:\d[\w.]*))|(?<operator>>>>=|>>>=|>>=|<<=|>>>|>>|<<|::|->|\+\+|--|&&|\|\||==|!=|<=|>=|\+=|-=|\*=|\/=|%=|&=|\|=|\^=|\.\.\.)|(?<other>[\s\S])/gu;
    let match;
    while ((match = re.exec(code))) {
        if (match.groups.space) continue;
        const kind = Object.keys(match.groups).find(key => match.groups[key] !== undefined);
        // Prettier có thể căn lề lại Javadoc nhưng nội dung phải được giữ.
        const value = kind === 'comment' ? match[0].replace(/\s+/g, '') : match[0];
        tokens.push({ text: match[0], kind, value, index: match.index });
    }
    return tokens;
}

function fingerprint(code) {
    return JSON.stringify(javaTokens(code).map(t => [t.kind, t.value]));
}

function unindent(code) {
    const lines = code.replace(/^\n+|\n+$/g, '').split('\n');
    const min = Math.min(...lines.filter(line => line.trim()).map(line => line.match(/^ */)[0].length));
    return lines.map(line => line.slice(Math.min(min, line.match(/^ */)[0].length))).join('\n');
}

// Chỉ dùng cho đoạn cố ý sai cú pháp mà parser không thể đọc.
function formatInvalidJava(code) {
    const tokens = javaTokens(code);
    const lines = [];
    let line = '', indent = 0, parens = 0;
    const flush = () => {
        if (line.trim()) lines.push('    '.repeat(indent) + line.trim());
        line = '';
    };
    for (let i = 0; i < tokens.length; i++) {
        const t = tokens[i], next = tokens[i + 1]?.text;
        if (t.kind === 'comment') {
            if (line) line += ' ';
            line += t.text;
            flush();
            continue;
        }
        if (t.text === '}') {
            flush();
            indent = Math.max(0, indent - 1);
            line = '}';
            if (![';', ',', ')', 'else', 'catch', 'finally'].includes(next)) flush();
        } else if (t.text === '{') {
            line += (line && !line.endsWith(' ') ? ' ' : '') + '{';
            flush();
            indent++;
        } else if (t.text === ';') {
            line += ';';
            if (parens === 0) flush();
            else line += ' ';
        } else if (t.text === '(') {
            if (/\b(?:if|for|while|switch|catch|synchronized)$/.test(line)) line += ' ';
            line += '(';
            parens++;
        } else if (t.text === ')') {
            line = line.trimEnd() + ')';
            parens = Math.max(0, parens - 1);
        } else if (t.text === ',') {
            line = line.trimEnd() + ', ';
        } else if (t.text === '.' || t.text === '[' || t.text === ']') {
            line = line.trimEnd() + t.text;
        } else {
            const prev = tokens[i - 1];
            const tight = !line || /[.(\[]$/.test(line) ||
                ['++', '--'].includes(t.text) || ['!', '~'].includes(prev?.text);
            line += (tight || line.endsWith(' ') ? '' : ' ') + t.text;
        }
    }
    flush();
    const result = lines.join('\n');
    return fingerprint(result) === fingerprint(code) ? result : code.trim();
}

async function formatJava(code) {
    if (cache.has(code)) return cache.get(code);
    const options = {
        parser: 'java',
        plugins: [javaPlugin],
        tabWidth: 4,
        printWidth: 88,
        useTabs: false,
        endOfLine: 'lf'
    };
    const wrappers = [
        { before: 'class PPJFormatSnippet {\n    void ppjBody() {\n', after: '\n    }\n}\n', count: 2 },
        { before: 'class PPJFormatSnippet {\n', after: '\n}\n', count: 1 },
        { before: '', after: '', count: 0 }
    ];
    for (const wrapper of wrappers) {
        try {
            const formatted = await prettier.format(wrapper.before + code + wrapper.after, options);
            const lines = formatted.trimEnd().split('\n');
            const result = wrapper.count
                ? unindent(lines.slice(wrapper.count, -wrapper.count).join('\n'))
                : formatted.trimEnd();
            if (fingerprint(result) !== fingerprint(code)) continue;
            cache.set(code, result);
            return result;
        } catch {
            // Đoạn thành viên, chương trình hoàn chỉnh hoặc ví dụ lỗi: thử ngữ cảnh tiếp.
        }
    }
    const fallback = formatInvalidJava(code);
    cache.set(code, fallback);
    return fallback;
}

async function main() {
    const report = { lessons: 0, blocks: 0, javaBlocks: 0, changedFiles: 0, preserved: 0 };
    for (const lesson of course.lessons) {
        const file = path.join(ROOT, 'content', lesson.file);
        const original = fs.readFileSync(file, 'utf8');
        const pattern = new RegExp('^' + FENCE + '([\\w+-]*)([^\\n]*)\\n([\\s\\S]*?)\\n' + FENCE + '[ \\t]*$', 'gm');
        let result = '', last = 0;
        for (const match of original.matchAll(pattern)) {
            report.blocks++;
            const language = match[1].toLowerCase();
            let code = match[3];
            if (language === 'java') {
                report.javaBlocks++;
                const formatted = await formatJava(code);
                if (fingerprint(formatted) !== fingerprint(code)) throw Error('Formatter thay token trong ' + lesson.id);
                report.preserved++;
                code = formatted;
            }
            result += original.slice(last, match.index) + FENCE + match[1] + match[2] + '\n' + code + '\n' + FENCE;
            last = match.index + match[0].length;
        }
        result += original.slice(last);
        if (result !== original) {
            report.changedFiles++;
            if (!process.argv.includes('--check')) fs.writeFileSync(file, result, 'utf8');
        }
        report.lessons++;
    }
    console.log(JSON.stringify(report, null, 2));
    if (process.argv.includes('--check') && report.changedFiles) process.exitCode = 1;
}

module.exports = { formatJava, javaTokens, fingerprint };
if (require.main === module) main().catch(error => {
    console.error(error);
    process.exitCode = 1;
});
