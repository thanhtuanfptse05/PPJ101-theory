#!/usr/bin/env node
/**
 * run-java.cjs — chạy thật mọi chương trình mẫu trong bài và lưu kết quả cùng vết từng dòng.
 *
 *   node tools/run-java.cjs            # chỉ chạy chương trình mới hoặc vừa sửa
 *   node tools/run-java.cjs --check    # chạy lại tất cả, báo lỗi nếu kết quả khác bài
 *   node tools/run-java.cjs v1-5-1     # một bài
 *
 * Khối trong Markdown:
 *   ```java run            chương trình đầy đủ, chạy được
 *   ```java run in="3|4"   có dữ liệu gõ từ bàn phím, mỗi dấu | là một dòng
 *   ```java bad            cố ý lỗi biên dịch
 *   ```python run          đoạn Python 3 để đối chiếu ở chương 12
 * Khối ```text ngay sau đó phải trùng kết quả thật. Dữ liệu lưu ở content/_runs/<id>.json để
 * bước build không cần JDK.
 */
'use strict';
const fs = require('fs'), os = require('os'), path = require('path'), crypto = require('crypto');
const { execFileSync, spawnSync } = require('child_process');
const { practice } = require('./practice.cjs');
const COURSE = require('../content/_course.js');
const ROOT = path.join(__dirname, '..');
const RUNS = path.join(ROOT, 'content/_runs');
const FENCE = '`'.repeat(3);
const key = (code, stdin = '') => crypto.createHash('sha1').update(code.trim() + '\0' + stdin).digest('hex').slice(0, 12);
const stdinOf = (info) => { const m = /\bin="([^"]*)"/.exec(info); return m ? m[1].split('|').join('\n') + '\n' : ''; };

/** Mọi khối `java run`/`java bad` cùng kết quả ghi ngay bên dưới. */
function blocks(md) {
    const re = new RegExp('^' + FENCE + '(java|python) (run|bad)([^\\n]*)\\n([\\s\\S]*?)\\n' + FENCE + '[ \\t]*$', 'gm');
    return [...md.matchAll(re)].map((m) => {
        const rest = md.slice(m.index + m[0].length);
        // Kết quả là khối text đầu tiên trước chương trình chạy kế tiếp (có thể nằm trong lời giải).
        const stop = rest.search(new RegExp('^' + FENCE + '(?:java|python) (?:run|bad)', 'm'));
        const next = (stop < 0 ? rest : rest.slice(0, stop)).match(new RegExp('^' + FENCE + 'text\\n([\\s\\S]*?)\\n?' + FENCE + '[ \\t]*$', 'm'));
        return { lang: m[1], mode: m[2], stdin: stdinOf(m[3]), code: m[4], expect: next ? next[1] : null };
    });
}
function load(id) {
    const f = path.join(RUNS, id + '.json');
    return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : {};
}
function python(code, stdin, env) {
    for (const cmd of process.platform === 'win32' ? ['python', 'python3', 'py'] : ['python3', 'python']) {
        const r = spawnSync(cmd, ['-X', 'utf8', '-c', code], { input: stdin, encoding: 'utf8', timeout: 15000, windowsHide: true, env });
        if (r.error || /Microsoft Store/.test(r.stderr)) continue;
        // Giữ dòng cuối của traceback: tên lỗi và lý do, không phụ thuộc phiên bản Python.
        const last = r.status ? r.stderr.trim().split('\n').pop() : '';
        return (r.stdout + last).replace(/\r/g, '').trimEnd();
    }
    throw Error('Cần Python 3 để kiểm các đoạn Python');
}
/** Chạy một loạt chương trình, trả về kết quả theo khóa. */
function runAll(jobs) {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ppj101-run-'));
    const env = { ...process.env };
    delete env.JAVA_TOOL_OPTIONS;
    delete env._JAVA_OPTIONS;
    const res = {};
    try {
        for (const j of jobs) if (j.lang === 'python') res[j.key] = { out: python(j.code, j.stdin, env) };
        const list = [...new Map(jobs.filter((j) => j.lang !== 'python').map((j) => [j.key, j])).values()];
        fs.mkdirSync(path.join(dir, 'jobs'));
        for (const j of list) {
            const d = path.join(dir, 'jobs', j.key);
            fs.mkdirSync(d);
            fs.writeFileSync(path.join(d, 'Main.java'), j.code + '\n');
            if (j.stdin) fs.writeFileSync(path.join(d, 'stdin.txt'), j.stdin);
        }
        const opt = { env, stdio: ['ignore', 'pipe', 'inherit'], windowsHide: true };
        execFileSync('javac', ['--add-modules', 'jdk.jdi', '-encoding', 'UTF-8', '-d', dir, path.join(__dirname, 'tracer/Tracer.java')], opt);
        execFileSync('java', ['--add-modules', 'jdk.jdi', '-Dfile.encoding=UTF-8', '-cp', dir, 'Tracer', path.join(dir, 'jobs')], opt);
        for (const j of list) {
            const f = path.join(dir, 'jobs', j.key, 'result.json');
            const r = fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : { error: 'Không chạy được' };
            // Số dòng bên trong thư viện đổi theo bản vá JDK, người học cũng không cần đọc.
            if (r.out) r.out = r.out.replace(/(?:\tat java\.base\/[^\n]*(?:\n|$))+/g, '\t... (các dòng bên trong thư viện Java)\n').trimEnd();
            res[j.key] = r;
        }
    } finally { fs.rmSync(dir, { recursive: true, force: true }); }
    return res;
}
function main() {
    const check = process.argv.includes('--check');
    const only = process.argv.slice(2).filter((a) => !a.startsWith('--'));
    const lessons = COURSE.lessons.filter((l) => !only.length || only.includes(l.id));
    fs.mkdirSync(RUNS, { recursive: true });
    const plan = [], jobs = [], errors = [];
    for (const l of lessons) {
        const md = fs.readFileSync(path.join(ROOT, 'content', l.file), 'utf8').replace(/\r/g, '');
        const p = practice(md);
        const items = [{ mode: 'run', stdin: '', code: p.java, expect: p.first }, { mode: 'run', stdin: '', code: p.revised, expect: p.second }, ...blocks(md)];
        const old = load(l.id);
        for (const it of items) {
            it.key = key(it.code, it.stdin);
            if (check || !old[it.key]) jobs.push(it);
        }
        plan.push({ l, items, old });
    }
    const got = jobs.length ? runAll(jobs) : {};
    for (const { l, items, old } of plan) {
        const now = {};
        for (const it of items) {
            const r = got[it.key] || old[it.key];
            now[it.key] = r;
            const actual = r.compile ?? r.out;
            const first = it.code.split('\n').find((x) => /print|class (?!Main)/.test(x)) || '';
            if (r.error) errors.push(`${l.id}: ${r.error} (${first.trim()})`);
            else if ((it.mode === 'bad') !== (r.compile !== undefined)) errors.push(`${l.id}: ${it.mode === 'bad' ? 'phải lỗi biên dịch nhưng javac chấp nhận' : 'lỗi biên dịch: ' + r.compile} (${first.trim()})`);
            else if (it.expect === null) errors.push(`${l.id}: thiếu khối kết quả sau chương trình (${first.trim()})`);
            else if (actual.trimEnd() !== it.expect.trimEnd()) errors.push(`${l.id}: kết quả thật ${JSON.stringify(actual)} khác bài ${JSON.stringify(it.expect)}`);
        }
        fs.writeFileSync(path.join(RUNS, l.id + '.json'), JSON.stringify(now) + '\n');
    }
    const total = plan.reduce((n, p) => n + p.items.length, 0);
    console.log(`Chương trình mẫu: ${total}, vừa chạy ${jobs.length}, sai lệch ${errors.length}`);
    if (errors.length) { console.error(errors.join('\n')); process.exitCode = 1; }
}
module.exports = { key, stdinOf, blocks, load, runAll };
if (require.main === module) main();
