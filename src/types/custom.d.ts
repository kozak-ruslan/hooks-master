// Allow importing plain JavaScript modules from TypeScript/TSX files
// This prevents errors like: "Could not find a declaration file for module './examples/Home'"
declare module '*.js' {
  const value: any;
  export default value;
}

// Fallback: treat any non-typed module as `any` to allow importing plain JS files without .d.ts
declare module '*';
