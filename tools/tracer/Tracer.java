import com.sun.jdi.*;
import com.sun.jdi.connect.*;
import com.sun.jdi.event.*;
import com.sun.jdi.request.*;
import java.io.*;
import java.nio.charset.StandardCharsets;
import java.nio.file.*;
import java.util.*;
import java.util.concurrent.*;
import javax.tools.*;

/**
 * Biên dịch và chạy từng bước các chương trình mẫu trên JVM thật.
 * Mỗi thư mục con của args[0] có Main.java và tùy chọn stdin.txt. Kết quả: result.json cùng thư mục.
 */
public class Tracer {

    static final int MAX_STEPS = 90;

    public static void main(String[] args) throws Exception {
        File[] jobs = new File(args[0]).listFiles(File::isDirectory);
        ExecutorService pool = Executors.newFixedThreadPool(
            Math.max(2, Runtime.getRuntime().availableProcessors()));
        List<Future<?>> all = new ArrayList<>();
        for (File job : jobs) all.add(pool.submit(() -> {
            try {
                Files.writeString(job.toPath().resolve("result.json"), new Tracer().run(job.toPath()));
            } catch (Throwable t) {
                System.err.println(job + ": " + t);
            }
        }));
        for (Future<?> f : all) f.get();
        pool.shutdown();
    }

    final Map<Long, Integer> ids = new HashMap<>();
    final StringBuilder out = new StringBuilder();
    final List<String> steps = new ArrayList<>();

    String run(Path dir) throws Exception {
        JavaCompiler javac = ToolProvider.getSystemJavaCompiler();
        StringWriter messages = new StringWriter();
        String source = dir.resolve("Main.java").toString();
        boolean ok;
        try (StandardJavaFileManager fm = javac.getStandardFileManager(null, Locale.ENGLISH, StandardCharsets.UTF_8)) {
            ok = javac.getTask(messages, fm, null,
                List.of("-g", "--release", "21", "-encoding", "UTF-8", "-Xlint:none", "-d", dir.toString()),
                null, fm.getJavaFileObjects(source)).call();
        }
        if (!ok) {
            String m = messages.toString().replace(source, "Main.java").replace("\r", "");
            return "{\"compile\":" + quote(m.stripTrailing()) + "}";
        }
        trace(dir);
        return "{\"out\":" + quote(out.toString().replace("\r", "").stripTrailing())
            + ",\"steps\":[" + String.join(",", steps) + "]}";
    }

    void trace(Path dir) throws Exception {
        LaunchingConnector c = Bootstrap.virtualMachineManager().defaultConnector();
        Map<String, Connector.Argument> a = c.defaultArguments();
        a.get("main").setValue("Main");
        a.get("options").setValue("-cp \"" + dir + "\" -Xshare:auto -Duser.language=en -Duser.country=US"
            + " -Dfile.encoding=UTF-8 -Dstdout.encoding=UTF-8 -Dstderr.encoding=UTF-8");
        VirtualMachine vm = c.launch(a);
        Process p = vm.process();
        ByteArrayOutputStream bytes = new ByteArrayOutputStream();
        ByteArrayOutputStream err = new ByteArrayOutputStream();
        Thread errReader = new Thread(() -> {
            try { p.getErrorStream().transferTo(err); } catch (IOException e) { /* VM đã đóng */ }
        });
        errReader.start();
        Path in = dir.resolve("stdin.txt");
        try (OutputStream os = p.getOutputStream()) {
            if (Files.exists(in)) os.write(Files.readAllBytes(in));
        }
        EventRequestManager rm = vm.eventRequestManager();
        ClassPrepareRequest prep = rm.createClassPrepareRequest();
        prep.addClassFilter("Main");
        prep.enable();
        StepRequest step = null;
        boolean live = true;
        long limit = System.currentTimeMillis() + 60000;
        while (live) {
            EventSet set = vm.eventQueue().remove(1000);
            drain(p, bytes);
            if (System.currentTimeMillis() > limit) { p.destroyForcibly(); out.append("[quá thời gian]"); break; }
            if (set == null) continue;
            for (Event e : set) {
                if (e instanceof ClassPrepareEvent cp) {
                    Method m = cp.referenceType().methodsByName("main").get(0);
                    BreakpointRequest b = rm.createBreakpointRequest(m.location());
                    b.enable();
                } else if (e instanceof BreakpointEvent b) {
                    record(b.thread(), b.location(), bytes);
                    step = rm.createStepRequest(b.thread(), StepRequest.STEP_LINE, StepRequest.STEP_INTO);
                    for (String x : List.of("java.*", "javax.*", "jdk.*", "sun.*", "com.sun.*")) step.addClassExclusionFilter(x);
                    step.enable();
                    b.request().disable();
                } else if (e instanceof StepEvent s) {
                    if (steps.size() >= MAX_STEPS) {
                        // Đủ phần đầu để xem. Bước tiếp dưới debugger rất chậm nên chạy lại bình thường để lấy kết quả.
                        steps.add("null");
                        p.destroyForcibly();
                        plain(dir);
                        return;
                    }
                    else record(s.thread(), s.location(), bytes);
                } else if (e instanceof VMDeathEvent || e instanceof VMDisconnectEvent) live = false;
            }
            try { set.resume(); } catch (VMDisconnectedException e) { live = false; }
        }
        p.waitFor(5, TimeUnit.SECONDS);
        p.getInputStream().transferTo(bytes);
        errReader.join(3000);
        out.append(bytes.toString(StandardCharsets.UTF_8));
        String es = err.toString(StandardCharsets.UTF_8);
        if (!es.isBlank()) {
            if (out.length() > 0 && out.charAt(out.length() - 1) != '\n') out.append('\n');
            out.append(es);
        }
    }

    void plain(Path dir) throws Exception {
        ProcessBuilder pb = new ProcessBuilder(Path.of(System.getProperty("java.home"), "bin", "java").toString(),
            "-cp", dir.toString(), "-Duser.language=en", "-Duser.country=US", "-Dstdout.encoding=UTF-8", "-Dstderr.encoding=UTF-8", "Main");
        pb.redirectErrorStream(true);
        Path in = dir.resolve("stdin.txt");
        if (Files.exists(in)) pb.redirectInput(in.toFile());
        Process q = pb.start();
        if (!Files.exists(in)) q.getOutputStream().close();
        Thread guard = new Thread(() -> {
            try { if (!q.waitFor(15, TimeUnit.SECONDS)) q.destroyForcibly(); } catch (InterruptedException e) { q.destroyForcibly(); }
        });
        guard.start();
        out.append(new String(q.getInputStream().readAllBytes(), StandardCharsets.UTF_8));
        q.waitFor();
    }

    static void drain(Process p, ByteArrayOutputStream to) throws IOException {
        try {
            InputStream is = p.getInputStream();
            while (is.available() > 0) to.write(is.readNBytes(is.available()));
        } catch (IOException e) {
            // JDK đang thay luồng lúc chương trình vừa kết thúc; phần còn lại được đọc ở cuối trace().
        }
    }

    void record(ThreadReference t, Location at, ByteArrayOutputStream bytes) throws Exception {
        StringBuilder sb = new StringBuilder("[" + at.lineNumber() + ","
            + bytes.toString(StandardCharsets.UTF_8).replace("\r", "").length() + ",[");
        List<StackFrame> frames = t.frames();
        boolean first = true;
        for (int i = frames.size() - 1; i >= 0; i--) {
            StackFrame f = frames.get(i);
            Method m = f.location().method();
            if (m.declaringType().name().startsWith("java") || m.isSynthetic() && !m.name().startsWith("lambda")) continue;
            if (!first) sb.append(',');
            first = false;
            String type = m.declaringType().name();
            String name = m.isConstructor() ? "new " + type : type.equals("Main") ? m.name() : type + "." + m.name();
            sb.append("[").append(quote(name)).append(",[");
            boolean fv = true;
            ObjectReference self = f.thisObject();
            if (self != null) { sb.append("[\"this\",").append(quote(show(self, 0))).append("]"); fv = false; }
            try {
                for (LocalVariable v : f.visibleVariables()) {
                    if (v.name().equals("args") && m.name().equals("main")) continue;
                    if (!fv) sb.append(',');
                    fv = false;
                    sb.append("[").append(quote(v.name())).append(",").append(quote(show(f.getValue(v), 0))).append("]");
                }
            } catch (AbsentInformationException e) { /* không có tên biến */ }
            sb.append("]]");
        }
        steps.add(sb.append("]]").toString());
    }

    String show(Value v, int depth) {
        if (v == null) return "null";
        if (v instanceof StringReference s) return "\"" + s.value().replace("\n", "\\n") + "\"";
        if (v instanceof CharValue ch) return ch.value() == 0 ? "'\\u0000'" : "'" + ch.value() + "'";
        if (v instanceof PrimitiveValue) return v.toString();
        if (v instanceof ArrayReference arr) {
            List<String> parts = new ArrayList<>();
            for (Value x : arr.getValues()) { if (parts.size() == 20) { parts.add("…"); break; } parts.add(show(x, depth + 1)); }
            return "#" + id(arr) + " {" + String.join(", ", parts) + "}";
        }
        if (!(v instanceof ObjectReference o)) return "?";
        ReferenceType t = o.referenceType();
        String n = t.name();
        if (Set.of("java.lang.Integer", "java.lang.Long", "java.lang.Double", "java.lang.Boolean", "java.lang.Character").contains(n))
            return show(o.getValue(t.fieldByName("value")), depth);
        if (n.equals("java.util.ArrayList")) {
            int size = ((IntegerValue) o.getValue(t.fieldByName("size"))).value();
            ArrayReference data = (ArrayReference) o.getValue(t.fieldByName("elementData"));
            List<String> parts = new ArrayList<>();
            for (int i = 0; i < size && i < 20; i++) parts.add(show(data.getValue(i), depth + 1));
            return "#" + id(o) + " [" + String.join(", ", parts) + "]";
        }
        if (n.equals("java.lang.StringBuilder")) {
            int count = ((IntegerValue) o.getValue(t.fieldByName("count"))).value();
            int coder = ((ByteValue) o.getValue(t.fieldByName("coder"))).value();
            ArrayReference b = (ArrayReference) o.getValue(t.fieldByName("value"));
            byte[] raw = new byte[coder == 0 ? count : count * 2];
            for (int i = 0; i < raw.length; i++) raw[i] = ((ByteValue) b.getValue(i)).value();
            return "StringBuilder \"" + new String(raw, coder == 0 ? StandardCharsets.ISO_8859_1 : StandardCharsets.UTF_16LE) + "\"";
        }
        String simple = n.substring(Math.max(n.lastIndexOf('.'), n.lastIndexOf('$')) + 1);
        if (n.startsWith("java") || n.startsWith("jdk") || n.contains("Lambda")) return simple;
        if (t instanceof ClassType ct && ct.isEnum()) {
            return ((StringReference) o.getValue(t.fieldByName("name"))).value();
        }
        if (depth > 2) return simple + "#" + id(o);
        List<String> parts = new ArrayList<>();
        for (Field f : t.allFields()) if (!f.isStatic() && !f.isSynthetic()) parts.add(f.name() + "=" + show(o.getValue(f), depth + 1));
        return simple + "#" + id(o) + " {" + String.join(", ", parts) + "}";
    }

    int id(ObjectReference o) { return ids.computeIfAbsent(o.uniqueID(), k -> ids.size() + 1); }

    static String quote(String s) {
        StringBuilder b = new StringBuilder("\"");
        for (char c : s.toCharArray()) {
            if (c == '"' || c == '\\') b.append('\\').append(c);
            else if (c == '\n') b.append("\\n");
            else if (c == '\t') b.append("\\t");
            else if (c < 32) b.append(String.format("\\u%04x", (int) c));
            else b.append(c);
        }
        return b.append('"').toString();
    }
}
