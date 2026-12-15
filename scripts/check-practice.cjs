'use strict';
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const {execFileSync} = require('node:child_process');
const assert = require('node:assert/strict');
const {practice} = require('../tools/practice.cjs');
const {lessons} = require('../content/_course.js');

const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ppj101-practice-'));
const only = process.argv.slice(2);
const selected = lessons.filter(l => !only.length || only.includes(l.section));
const errors = [];
let count = 0;
try {
    const files = [];
    const cases = [];
    for (const lesson of selected) {
        try {
            const p = practice(fs.readFileSync(path.resolve(__dirname, '../content', lesson.file), 'utf8'));
            for (const [src, expected] of [[p.java, p.first], [p.revised, p.second]]) {
                // Isolate classes with identical names, compile all sources in one pass.
                const pkg = 'lesson' + cases.length;
                fs.mkdirSync(path.join(dir, pkg));
                const file = pkg + '/Main.java';
                fs.writeFileSync(path.join(dir, file), 'package ' + pkg + ';\n' + src + '\n');
                cases.push({pkg, expected, id:lesson.id});
                files.push(file);
            }
        } catch(e) { errors.push(lesson.id + ' ' + e.message); }
    }
    const options = {cwd:dir, windowsHide:true, encoding:'utf8', timeout:60000};
    if (files.length) execFileSync('javac', ['--release','21','-encoding','UTF-8', ...files], options);
    for (const {pkg, expected, id} of cases) {
        try {
            const actual = execFileSync('java', ['-Dstdout.encoding=UTF-8','-cp','.',pkg+'.Main'], {...options, timeout:5000});
            assert.equal(actual.replace(/\r/g,'').trimEnd(), expected);
            count++;
        } catch(e) { errors.push(id+' '+pkg+' '+e.message); }
    }
    console.log('Java 21 · ' + count + '/' + (2 * selected.length) + ' bản đúng kết quả');
    if (errors.length || !count) { console.error(errors); process.exitCode=1; }
} finally { fs.rmSync(dir, {recursive:true,force:true}); }
