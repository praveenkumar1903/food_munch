import React from 'react';
import { View, Text } from 'react-native';
import './global.css';

const App = () => {
  return (
    <View className="flex-1 items-center justify-center bg-orange-50">
      <Text className="text-4xl font-bold text-orange-600">
        Food Munch
      </Text>

      <Text className="mt-2 text-base text-gray-500">
        Delicious food at your fingertips
      </Text>
    </View>
  );
};

export default App;