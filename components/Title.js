import React from 'react';
import { Text } from 'react-native';

function Title({ text, color }) {
    console.log('Title render'); // Dùng để quan sát số lần render trong console
    return <Text style={{ color, fontSize: 22, marginBottom: 16 }}>{text}</Text>;
}

// React.memo giúp tránh render lại nếu props (text, color) không đổi
export default React.memo(Title);
