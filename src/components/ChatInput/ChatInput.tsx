import { useState } from "react";
import styles from "./ChatInput.module.css";

type Props = {
  onSend: (text: string) => void;
  disabled: boolean;
};

export const ChatInput = ({ onSend, disabled }: Props) => {
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;
    onSend(input);
    setInput("");
  };

  return (
    <footer className={styles.inputArea}>
      <textarea
        className={styles.inputField}
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSend();
          }
        }}
        placeholder="AIに質問する..."
        disabled={disabled}
      />
      <button
        className={styles.sendButton}
        onClick={handleSend}
        disabled={disabled || !input.trim()}
      >
        送信
      </button>
    </footer>
  );
};
