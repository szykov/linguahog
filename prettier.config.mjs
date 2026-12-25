import { prettier } from 'lint-suite/prettier';

// lint-suite's style, but with 4 spaces.
export default { ...prettier, tabWidth: 4 };
