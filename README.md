# 🧪 NestJS Testing Guide

Hướng dẫn đầy đủ cách **cấu hình, viết test và chạy test** trong project NestJS.

---

# 🚀 1. Cài đặt

## Cài dependencies cần thiết

```bash
npm install --save-dev jest ts-jest @types/jest supertest
```

---

# ⚙️ 2. Cấu hình Jest

## 2.1 Tạo config

```bash
npx ts-jest config:init
```

---

## 2.2 Cấu hình `jest.config.ts`

```ts
import type { Config } from 'jest';

const config: Config = {
  preset: 'ts-jest',
  testEnvironment: 'node',

  moduleNameMapper: {
    '^src/(.*)$': '<rootDir>/src/$1',
  },

  rootDir: '.',
  testRegex: '.*\\.spec\\.ts$',

  moduleFileExtensions: ['ts', 'js', 'json'],
};

export default config;
```

---

## ❗ Quan trọng

Nếu trong `package.json` có:

```json
"jest": { ... }
```

➡️ **Phải xóa** để tránh conflict config.

Trong `tsconfig.json` phải thêm
```json
"types": ["jest", "node"]
```

---

# 🧾 3. Cấu hình TypeScript cho test

## `tsconfig.spec.json`

```json
{
  "extends": "./tsconfig.json",
  "compilerOptions": {
    "types": ["jest", "node"]
  }
}
```

---

# 📦 4. Scripts

Thêm vào `package.json`:

```json
"scripts": {
  "test": "jest",
  "test:watch": "jest --watch",
  "test:cov": "jest --coverage"
}
```

---

# 🧪 5. Viết test

---

## 5.1 Test Controller

```ts
import { Test, TestingModule } from '@nestjs/testing';
import { TaskController } from './task.controller';
import { TaskService } from './task.service';

describe('TaskController', () => {
  let controller: TaskController;

  const mockTaskService = {
    getListTasks: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TaskController],
      providers: [
        {
          provide: TaskService,
          useValue: mockTaskService,
        },
      ],
    }).compile();

    controller = module.get<TaskController>(TaskController);
  });

  it('should return tasks', async () => {
    mockTaskService.getListTasks.mockResolvedValue({ data: [] });

    const result = await controller.getTasks(
      { hxbToken: 'token' },
      { limit: 10 } as any,
    );

    expect(result).toEqual({ data: [] });
  });
});
```

---

## 5.2 Test Service

```ts
import { Test, TestingModule } from '@nestjs/testing';
import { TaskService } from './task.service';
import { HexabaseService } from '../hexabase/hexabase.service';

jest.mock('src/helpers/build-payload', () => ({
  buildPayload: jest.fn(),
}));

describe('TaskService', () => {
  let service: TaskService;

  const mockHexabaseService = {
    getListTasks: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TaskService,
        {
          provide: HexabaseService,
          useValue: mockHexabaseService,
        },
      ],
    }).compile();

    service = module.get<TaskService>(TaskService);
  });

  it('should call external service', async () => {
    mockHexabaseService.getListTasks.mockResolvedValue({ data: [] });

    const result = await service.getListTasks('token', {} as any);

    expect(result).toEqual({ data: [] });
  });
});
```

---

# ▶️ 6. Chạy test

## Chạy toàn bộ test

```bash
npm run test
```

---

## Chạy 1 file

```bash
npx jest src/task/task.controller.spec.ts
```

---

## Watch mode

```bash
npm run test:watch
```

---

## Coverage

```bash
npm run test:cov
```

Mở file:

```
coverage/lcov-report/index.html
```

---

# ❗ 7. Lỗi thường gặp

---

## ❌ Cannot find name 'beforeEach'

👉 Fix:

```json
"types": ["jest", "node"]
```

---

## ❌ Cannot find module 'src/...'

👉 Fix trong `jest.config.ts`:

```ts
moduleNameMapper: {
  '^src/(.*)$': '<rootDir>/src/$1',
}
```

---

## ❌ Multiple Jest configurations

👉 Nguyên nhân:

* Có cả `jest.config.ts`
* Và `"jest"` trong `package.json`

👉 Fix:

* Xóa config trong `package.json`

---

## ❌ DTO type error

👉 Fix nhanh trong test:

```ts
const body = { limit: 10 } as any;
```

---

# 🧠 8. Best Practices

---

## ✅ Mock dependency

```ts
const mockService = {
  method: jest.fn(),
};
```

---

## ✅ Clear mock

```ts
beforeEach(() => {
  jest.clearAllMocks();
});
```

---

## ✅ Naming

```
*.spec.ts       → unit test
*.e2e-spec.ts   → e2e test
```

---

# 🚀 9. Nâng cao (Optional)

---

## 🔥 E2E Test

* Test full flow API
* Dùng `supertest`

---

## 🔥 Coverage

```bash
npm run test:cov
```


