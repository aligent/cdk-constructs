# @aligent/cdk-secure-rest-api

## 2.0.1

### Patch Changes

- [#1777](https://github.com/aligent/cdk-constructs/pull/1777) [`b15c290`](https://github.com/aligent/cdk-constructs/commit/b15c29067d950cdb1febed96ab9b58f35808f1e6) Thanks [@toddhainsworth](https://github.com/toddhainsworth)! - Set default memory (256 MB), timeout (5s) and active X-Ray tracing on the default token authorizer Lambda so it passes `MicroserviceChecks`. Consumers can drop any local workaround.

## 2.0.0

### Major Changes

- [#1774](https://github.com/aligent/cdk-constructs/pull/1774) [`3caa132`](https://github.com/aligent/cdk-constructs/commit/3caa132bedfc136843b9fd55520e0bf4e2f13fd8) Thanks [@toddhainsworth](https://github.com/toddhainsworth)! - BREAKING: Replace the API key and usage plan with a default Lambda token authorizer (`Authorization: Bearer`, token held in a generated Secrets Manager secret) and stage-level throttling. Adds `authorizer` and `authorizerCacheTtl` props and a per-route `authorizer` override (`AuthorizationType.NONE` makes a route public). Removes `apiKey`, `usagePlan`, `apiKeyName` and `usagePlanName`. CORS default headers are now `Content-Type` and `Authorization`. The authorizer runs on Node.js 24, so the `aws-cdk-lib` peer dependency is now `^2.224.0`. See the README migration guide.

### Minor Changes

- [#1767](https://github.com/aligent/cdk-constructs/pull/1767) [`252e6c7`](https://github.com/aligent/cdk-constructs/commit/252e6c743819f317f74af8b18611e56053af4ec8) Thanks [@toddhainsworth](https://github.com/toddhainsworth)! - Add optional `allowedIps` prop to restrict API access by IP via a resource policy.

## 1.3.0

### Minor Changes

- [#1756](https://github.com/aligent/cdk-constructs/pull/1756) [`e28a7f9`](https://github.com/aligent/cdk-constructs/commit/e28a7f9c4dea45b892441aa05645eacfd9936659) Thanks [@toddhainsworth](https://github.com/toddhainsworth)! - Add `aliasPaths` to `SecureRestApiRoute`, allowing a route to be exposed under additional paths with the same methods and integration (e.g. renaming an endpoint without breaking existing consumers).

## 1.2.1

### Patch Changes

- [#1694](https://github.com/aligent/cdk-constructs/pull/1694) [`14c21ef`](https://github.com/aligent/cdk-constructs/commit/14c21ef9a92a1412c2a94a9a6a83ec9a963ba8cc) Thanks [@dependabot](https://github.com/apps/dependabot)! - chore(deps-dev): bump ts-jest from 29.4.9 to 29.4.11 in the testing-tools group across 1 directory

- [#1724](https://github.com/aligent/cdk-constructs/pull/1724) [`efba4ec`](https://github.com/aligent/cdk-constructs/commit/efba4ec206c255d7bdb3b868ab625cbcfa55496d) Thanks [@aikido-autofix](https://github.com/apps/aikido-autofix)! - [Aikido] Fix 6 security issues in axios, fast-uri, aws-cdk-lib and 2 more

- [#1732](https://github.com/aligent/cdk-constructs/pull/1732) [`841757c`](https://github.com/aligent/cdk-constructs/commit/841757c2e15914a6435e5127b5d7b0dd9320cbfb) Thanks [@dependabot](https://github.com/apps/dependabot)! - chore(deps): bump the aws group across 1 directory with 11 updates

- [#1734](https://github.com/aligent/cdk-constructs/pull/1734) [`7759e15`](https://github.com/aligent/cdk-constructs/commit/7759e15e77c2da4e1f2e2b2d6990a0da23f1957b) Thanks [@aikido-autofix](https://github.com/apps/aikido-autofix)! - [Aikido] Fix security issue in brace-expansion via minor version upgrade from 1.1.12 to 1.1.16

## 1.2.0

### Minor Changes

- [#1720](https://github.com/aligent/cdk-constructs/pull/1720) [`2649bf8`](https://github.com/aligent/cdk-constructs/commit/2649bf833e9b8bec9261918bd013b4b71f368fe5) Thanks [@toddhainsworth](https://github.com/toddhainsworth)! - Support nested (multi-segment) route paths in the `routes` helper. Paths such as `rewards/accounts/{accountId}/redeem` now create the intermediate resources instead of throwing `ResourceSPathPartOnly` at synth time. Routes sharing a common prefix resolve idempotently.

  Add a `deployOptions` prop (CDK `StageOptions`) so the deployed stage name and other stage settings can be configured. Defaults to the CDK `prod` stage when omitted.

## 1.1.2

### Patch Changes

- [#1688](https://github.com/aligent/cdk-constructs/pull/1688) [`5fc3de2`](https://github.com/aligent/cdk-constructs/commit/5fc3de2da74962c1e11a57a375fb11c71406d5c8) Thanks [@dependabot](https://github.com/apps/dependabot)! - chore(deps): bump the aws group across 1 directory with 10 updates

## 1.1.1

### Patch Changes

- [#1689](https://github.com/aligent/cdk-constructs/pull/1689) [`6f1930f`](https://github.com/aligent/cdk-constructs/commit/6f1930f8d8b6d646252217a4c7363458bd22f597) Thanks [@toddhainsworth](https://github.com/toddhainsworth)! - Fix published artifact: declarations (`*.d.ts`) were missing from the tarball because the package had no `.npmignore`, so `npm pack` fell back to the workspace `.gitignore` (which excludes build outputs). Consumers with `isolatedModules: true` then resolved `index.ts` directly and hit `TS1205` on the type re-exports. This release adds the package's own `.npmignore` (matching sibling packages) and converts the type re-exports in `index.ts` to `export type`.

## 1.1.0

### Minor Changes

- [#1667](https://github.com/aligent/cdk-constructs/pull/1667) [`631a92c`](https://github.com/aligent/cdk-constructs/commit/631a92ce3b8846a97c757a2145a369f287ef4ad3) Thanks [@toddhainsworth](https://github.com/toddhainsworth)! - Add new `SecureRestApi` construct for provisioning an API Gateway REST API secured with API key authentication and usage plan throttling. Supports configurable routes (accepting any CDK `Integration`), CORS options, and throttle limits.

### Patch Changes

- [#1669](https://github.com/aligent/cdk-constructs/pull/1669) [`8006ed3`](https://github.com/aligent/cdk-constructs/commit/8006ed327661e66d9e9b91b2d3ec205594ba4c06) Thanks [@dependabot](https://github.com/apps/dependabot)! - chore(deps): bump the aws group across 1 directory with 9 updates
