/** Công cụ chuyển đổi thời gian nguyên. */
public class DocMath {
    /** Tạo đối tượng tiện ích; không cần dùng trong bài. */
    public DocMath() {}
    /**
     * Tính số phút của một số giờ nguyên không âm.
     * @param hours số giờ, phải không âm
     * @return số phút tương ứng
     * @throws IllegalArgumentException nếu hours âm
     */
    public static long toMinutes(int hours) {
        if (hours < 0) throw new IllegalArgumentException("hours < 0");
        return 60L * hours;
    }
}
