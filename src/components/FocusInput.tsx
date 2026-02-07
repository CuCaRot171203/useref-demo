import { useRef, useState } from "react";
import { usePrevious } from "../hooks/usePrevious";

function FocusInput() {
  /**
   * useRef để truy cập DOM input
   */
  const inputRef = useRef<HTMLInputElement | null>(null);

  /**
   * State lưu text hiện tại
   */
  const [text, setText] = useState("");

  /**
   * Gọi customhook để lấy giá trị trước đó
   */
  const prevText = usePrevious(text);

  /**
   * Focus vào input khi click vào button
   */
  const handleFocus = () => {
    inputRef.current?.focus();
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>useRef & Custom Hook Demo</h2>

      {/* Gán ref cho input */}
      <input
        ref={inputRef}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type something..."
      />

      <br />

      {/* Button sử dụng useRef để thao tác DOM */}
      <button onClick={handleFocus}>Focus Input</button>

      <p>Current value: {text}</p>
      <p>Previous value: {prevText ?? "None"}</p>
    </div>
  );
}

export default FocusInput;
