'use strict';

const { renderCode } = require('./code-highlight.cjs');

// Each exercise lives in the lesson itself. Derive the alternate program from
// the exact same edit that the learner reads and the Java checks execute.
function practice(source) {
    const intro = source.split(/^:::summary/m)[0].replace(/\r/g, '');
    const start = intro.indexOf('## Thử ngay ·');
    if (start < 0) throw Error('Thiếu bài thực hành mở đầu');
    const raw = intro.slice(start);
    const fence = '\x60\x60\x60';
    const parts = raw.split(new RegExp('^' + fence + '(?:java|text)? *$', 'gm')).map(s => s.trim());
    const [question, java, between, first, steps, second, reason] = parts;
    const split = steps?.indexOf('**Thử sửa.**');
    const edit = steps?.match(/Đổi \x60([^\x60\n]+)\x60 thành \x60([^\x60\n]+)\x60/);
    if (parts.length !== 7 || split < 1 || !edit || !reason || !first || !second || first === second)
        throw Error('Thiếu đề, kết quả, giải thích hoặc câu đổi mã');
    const [, before, after] = edit;
    if (java.split(before).length !== 2) throw Error('Phải tìm được đúng một lần ' + before);
    const revised = java.replace(before, () => after);
    const line = java.slice(0, java.indexOf(before)).split('\n').length - 1;
    return { raw, question, java, between, first, steps: steps.slice(0, split),
        task: steps.slice(split), second, reason, revised, line };
}

function renderPractice(p, md) {
    const code = (text, label, changed = false) => {
        const html = renderCode({ text, lang: 'java' })
            .replace(/<span>Java[^<]*<\/span>/, '<span>' + label + '</span>');
        if (!changed) return html;
        return html.replace(/(<code class="hljs language-java">)([\s\S]*?)(<\/code>)/,
            (_, tag, content, end) => {
                const lines = content.split('\n');
                lines[p.line] = '<mark>' + lines[p.line] + '</mark>';
                return tag + lines.join('\n') + end;
            });
    };
    const output = (text) => renderCode({ text, lang: 'text' }).replace(/Văn bản \/ kết quả|Màn hình in ra/, 'Màn hình sẽ in');
    return '<section class="practice">' + md(p.question) +
        code(p.java, 'Main.java') + md(p.between) +
        '<details class="practice-result"><summary>Xem kết quả và giải thích từng bước</summary>' +
        output(p.first) + md(p.steps) + '</details>' +
        '<div class="practice-task">' + md(p.task) +
        '<details class="practice-result"><summary>Xem dòng đã sửa và kết quả mới</summary>' +
        code(p.revised, 'Main.java · đã sửa dòng ' + (p.line + 1), true) +
        output(p.second) + md(p.reason) + '</details></div>' +
        '<details class="practice-help"><summary>Cách chạy trên máy của bạn</summary>' +
        '<p>Lưu một trong hai bản với tên <b>Main.java</b>. Trong cửa sổ lệnh ở thư mục vừa lưu, dùng JDK 21 để chạy trực tiếp tệp này.</p>' +
        renderCode({text:'java Main.java',lang:'powershell'}) +
        '<p>Để thử cách khác, tự sửa một dòng, lưu tệp rồi chạy lại. Trang này hiển thị kết quả đã kiểm tra của hai bản mẫu.</p></details></section>';
}
module.exports = {practice, renderPractice};
