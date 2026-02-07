import { useEffect, useRef } from "react";

/**
 * Custom Hook: usePrevious
 * - Nhận vào 1 giá trị
 * - Trả về giá trị trước đó của nó
 */
export function usePrevious<T>(value: T): T | undefined {

    // Khởi tạo useRef deder lưu giá trị cũ
    const ref = useRef<T>();

    /**
     * - Lưu giá trị hiện tại vào ref
     * - Lần render tiếp theo thì ref.current là giá trị cũ
     */
    useEffect(() => {
        ref.current = value;
    }, [value]);

    // Trả về giá trị trước đó
    return ref.current;
}