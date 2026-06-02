import type { Message } from '../../types/message';
import styles from './ChatMessage.module.css';

type Props = { message: Message };

export const ChatMessage = ({ message }: Props) => (
  <div className={`${styles.wrapper} ${message.isUser ? styles.user : styles.ai}`}>
    <div className={styles.bubble} style={{ whiteSpace: 'pre-wrap' }}>
      {message.text}
    </div>
  </div>
);