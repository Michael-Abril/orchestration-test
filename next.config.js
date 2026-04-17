/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack: (config) => {
    // Stub React Native deps pulled in by @metamask/sdk via @varity-labs/ui-kit
    config.resolve.alias = {
      ...config.resolve.alias,
      '@react-native-async-storage/async-storage': false,
    };
    return config;
  },
};

module.exports = nextConfig;
