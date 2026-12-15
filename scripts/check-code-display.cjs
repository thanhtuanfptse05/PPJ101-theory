const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const course = require('../content/_course.js');
const { fingerprint, formatJava, javaTokens } = require('../tools/format-code.cjs');
const ROOT = path.join(__dirname, '..');
const decode = value => value.replace(/<[^>]+>/g, '').replace(/&(?:amp|lt|gt|quot|#\d+|#x[0-9a-f]+);/gi, entity => {
    const named = { '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"' };
    if (named[entity]) return named[entity];
    return String.fromCodePoint(entity.startsWith('&#x')
        ? parseInt(entity.slice(3, -1), 16)
        : parseInt(entity.slice(2, -1), 10));
});

async function main() {
    let blocks = 0, javaBlocks = 0, highlighted = 0;
    const FENCE = String.fromCharCode(96).repeat(3);
    for (const lesson of course.lessons) {
        const md = fs.readFileSync(path.join(ROOT, 'content', lesson.file), 'utf8').replace(/\r/g, '');
        const practice = require('../tools/practice.cjs').practice(md);
        const html = fs.readFileSync(path.join(ROOT, 'dist/bai', lesson.id + '.html'), 'utf8');
        const source = [...md.matchAll(new RegExp('^' + FENCE + '([\\w+-]*)[^\\n]*\\n([\\s\\S]*?)\\n' + FENCE + '[ \\t]*$', 'gm'))];
        const rendered = [...html.matchAll(/<code class="hljs language-([^"]+)">([\s\S]*?)<\/code>/g)];
        source.splice(2, 0, [null, 'java', practice.revised]);
        source.splice(4, 0, [null, 'powershell', 'java Main.java']);
        assert.equal(rendered.length, source.length, lesson.id + ': mất khối code khi render');
        for (let i = 0; i < source.length; i++) {
            const code = source[i][2], displayed = decode(rendered[i][2]);
            assert.equal(displayed, code, lesson.id + ': highlight đổi nội dung hiển thị');
            blocks++;
            if (source[i][1] === 'java') {
                javaBlocks++;
                assert.match(rendered[i][2], /hljs-/, lesson.id + ': Java chưa tô màu');
                const tokens = javaTokens(code);
                let parentheses = 0;
                for (let j = 0; j < tokens.length; j++) {
                    const token = tokens[j], next = tokens[j + 1];
                    if (token.text === '(') parentheses++;
                    if (token.text === ')') parentheses--;
                    if (token.text === ';' && parentheses <= 0 && next && next.kind !== 'comment') {
                        const gap = code.slice(token.index + token.text.length, next.index);
                        assert.match(gap, /\n/, lesson.id + ': còn dồn câu lệnh sau dấu chấm phẩy');
                    }
                }
            }
            if (rendered[i][2].includes('hljs-')) highlighted++;
        }
    }
    const sample = fs.readFileSync(path.join(ROOT, 'dist/bai/v1-5-1.html'), 'utf8');
    const first = decode([...sample.split('class="box box-example"')[1].matchAll(/<code class="hljs language-java">([\s\S]*?)<\/code>/g)][0][1]);
    assert.match(first, /int i = 0;\n/);
    assert.match(first, /while \(i < 3\) \{\n    System\.out\.print/);
    assert.match(first, /\n    i\+\+;\n\}/);
    const { marked } = require('marked');
    const { renderInlineCode } = require('../tools/code-highlight.cjs');
    marked.use({ renderer: { codespan: renderInlineCode } });
    for (const code of ['0 <= i && i < n', 'List<String>', '"<&>"']) {
        const inline = marked.parseInline(String.fromCharCode(96) + code + String.fromCharCode(96));
        assert.equal(decode(inline), code, 'Inline code bị đổi dấu <, > hoặc &');
    }
    const tricky = [
        'for(int i=0;i<3;i++){System.out.print("a;b{c}");}',
        'int x=1; // comment\nx++;System.out.print(x);',
        'int i=0;while(i<3){i++;}System.out.print(i);',
        'int n = 2 + );',
        'String s = "oops;'
    ];
    for (const text of tricky) {
        const result = await formatJava(text);
        assert.equal(fingerprint(result), fingerprint(text), 'Format làm đổi ví dụ hoặc literal');
    }
    console.log(JSON.stringify({ lessons: course.lessons.length, blocks, javaBlocks, highlighted, contentPreserved: true, whileLayout: 'passed', edgeCases: tricky.length }, null, 2));
}
main().catch(error => { console.error(error); process.exitCode = 1; });
