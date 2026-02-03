import React, { createContext, useState } from 'react';

// Tạo Context rỗng (chỉ định nghĩa cấu trúc dữ liệu chia sẻ)
export const ThemeContext = createContext();

// Tạo Provider để bao bọc toàn bộ ứng dụng
export function ThemeProvider({ children }) {
  // State theme: 'light' hoặc 'dark'
  const [theme, setTheme] = useState('light');

  // Hàm toggleTheme: đổi giữa 'light' và 'dark'
  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  // Cung cấp dữ liệu và hàm cho toàn bộ cây component
  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
