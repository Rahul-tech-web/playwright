import { test as baseTest } from '@playwright/test';
type BaseData = {
  loginData: {
    username: string;
    password: string;
  };
};

export const test = baseTest.extend<BaseData>({
  loginData: {
    username: 'Admin',
    password: 'admin123',
  },
});