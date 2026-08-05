import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: [
      "solutions/02_number/**/*.answer.ts",
      "solutions/03_string/**/*.answer.ts",
      "solutions/04_array/**/*.answer.ts",
      "solutions/05_object/**/*.answer.ts",
      "solutions/06_error/**/*.answer.ts",
      "solutions/07_async/**/*.answer.ts",
      "solutions/08_lifecycle/**/*.answer.ts",
      "solutions/09_mock/**/*.answer.ts",
      "solutions/10_module_mocking/**/*.answer.ts",
      "solutions/11_tdd/**/*.test.answer.ts",
      "solutions/12_supertest_basics/**/*.answer.ts",
      "solutions/13_http_requests/**/*.answer.ts",
      "solutions/14_http_errors/**/*.answer.ts",
      "solutions/15_repository_integration/**/*.answer.ts",
      "solutions/16_jwt_auth/**/*.answer.ts",
      "solutions/17_dependency_boundaries/**/*.answer.ts",
      "solutions/18_task_api_capstone/**/*.answer.ts",
    ],
  },
});
