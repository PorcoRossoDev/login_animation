module.exports = function (api) {
  api.cache(true);
  return {
    presets: [
      ["babel-preset-expo", { jsxImportSource: "nativewind" }],
      "nativewind/babel", 
    ],
    plugins: [
      // Nếu bạn có dùng reanimated, nó PHẢI nằm ở cuối cùng
      'react-native-reanimated/plugin',
    ],
  };
};