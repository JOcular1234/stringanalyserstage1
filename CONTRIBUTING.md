# Contributing to String Analyzer API

Thank you for your interest in contributing to the String Analyzer API project! This document provides guidelines and instructions for contributing.

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Setup](#development-setup)
- [How to Contribute](#how-to-contribute)
- [Coding Standards](#coding-standards)
- [Testing Guidelines](#testing-guidelines)
- [Commit Message Guidelines](#commit-message-guidelines)
- [Pull Request Process](#pull-request-process)

## Code of Conduct

- Be respectful and inclusive
- Welcome newcomers and help them get started
- Focus on constructive feedback
- Prioritize project goals and user experience

## Getting Started

1. **Fork the repository**
   ```bash
   # Click 'Fork' on GitHub
   ```

2. **Clone your fork**
   ```bash
   git clone https://github.com/your-username/stringanalyserstage1.git
   cd stringanalyserstage1
   ```

3. **Add upstream remote**
   ```bash
   git remote add upstream https://github.com/original-owner/stringanalyserstage1.git
   ```

4. **Install dependencies**
   ```bash
   npm install
   ```

5. **Run the server**
   ```bash
   npm run dev
   ```

## Development Setup

### Prerequisites

- Node.js v14 or higher
- npm or yarn
- Git
- Code editor (VS Code recommended)

### Recommended VS Code Extensions

- ESLint
- Prettier - Code formatter
- REST Client (for testing API endpoints)

### Environment Setup

1. Copy the example environment file:
   ```bash
   cp .env.example .env
   ```

2. Configure your local environment variables as needed

## How to Contribute

### Reporting Bugs

1. Check if the bug has already been reported in Issues
2. If not, create a new issue with:
   - Clear, descriptive title
   - Steps to reproduce
   - Expected behavior
   - Actual behavior
   - System information (OS, Node version)
   - Screenshots if applicable

### Suggesting Enhancements

1. Check if the enhancement has been suggested
2. Create an issue with:
   - Clear description of the enhancement
   - Use cases and benefits
   - Possible implementation approach
   - Any potential drawbacks

### Code Contributions

1. **Find an issue to work on**
   - Look for issues labeled `good first issue` or `help wanted`
   - Comment on the issue to claim it

2. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   # or
   git checkout -b fix/your-bug-fix
   ```

3. **Make your changes**
   - Write clean, readable code
   - Follow coding standards (see below)
   - Add tests for new functionality
   - Update documentation as needed

4. **Test your changes**
   ```bash
   npm test
   npm run test:coverage
   ```

5. **Commit your changes**
   ```bash
   git add .
   git commit -m "feat: add new feature"
   ```

6. **Push to your fork**
   ```bash
   git push origin feature/your-feature-name
   ```

7. **Create a Pull Request**
   - Go to the original repository
   - Click "New Pull Request"
   - Select your branch
   - Fill out the PR template

## Coding Standards

### JavaScript Style Guide

- Use ES6+ features (const/let, arrow functions, destructuring)
- Use meaningful variable and function names
- Keep functions small and focused (single responsibility)
- Add comments for complex logic
- Use JSDoc for function documentation

### File Organization

```javascript
// 1. Imports
import express from 'express';
import someUtil from '../utils/someUtil.js';

// 2. Constants
const MAX_LENGTH = 100;

// 3. Main logic
export const myFunction = (param) => {
  // Implementation
};

// 4. Helper functions (if needed)
const helperFunction = () => {
  // Implementation
};
```

### Naming Conventions

- **Variables**: camelCase (`userName`, `isValid`)
- **Constants**: UPPER_SNAKE_CASE (`MAX_LENGTH`, `API_KEY`)
- **Functions**: camelCase (`analyzeString`, `parseData`)
- **Files**: camelCase (`stringController.js`, `analyzeString.js`)
- **Classes**: PascalCase (if added)

### Error Handling

Always handle errors appropriately:

```javascript
// Good
try {
  const result = riskyOperation();
  return result;
} catch (error) {
  return res.status(500).json({ error: 'Operation failed' });
}

// Bad
const result = riskyOperation(); // No error handling
```

### Async/Await

Use async/await instead of callbacks or raw promises:

```javascript
// Good
export const myAsyncFunction = async (req, res) => {
  try {
    const data = await fetchData();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Avoid
fetchData()
  .then(data => res.json(data))
  .catch(err => res.status(500).json({ error: err }));
```

## Testing Guidelines

### Writing Tests

All new features and bug fixes should include tests.

#### Unit Tests

Test individual functions in isolation:

```javascript
import analyzeString from '../utils/analyzeString.js';

describe('analyzeString', () => {
  test('should detect palindromes', () => {
    const result = analyzeString('racecar');
    expect(result.is_palindrome).toBe(true);
  });
});
```

#### Integration Tests

Test API endpoints:

```javascript
import request from 'supertest';
import app from '../server.js';

describe('POST /strings', () => {
  test('should create new string', async () => {
    const response = await request(app)
      .post('/strings')
      .send({ value: 'test' })
      .expect(201);
    
    expect(response.body.value).toBe('test');
  });
});
```

### Test Coverage

- Aim for at least 70% code coverage
- Focus on testing critical paths
- Include edge cases and error conditions
- Run coverage reports: `npm run test:coverage`

### Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage

# Run specific test file
npm test -- tests/analyzeString.test.js
```

## Commit Message Guidelines

Follow the [Conventional Commits](https://www.conventionalcommits.org/) specification:

### Format

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types

- **feat**: New feature
- **fix**: Bug fix
- **docs**: Documentation only
- **style**: Code style changes (formatting, semicolons, etc.)
- **refactor**: Code refactoring (no functional changes)
- **perf**: Performance improvements
- **test**: Adding or updating tests
- **chore**: Maintenance tasks (dependencies, build, etc.)

### Examples

```bash
feat(api): add pagination support for GET /strings

Add limit and offset query parameters to paginate results.
Includes tests and documentation updates.

Closes #123
```

```bash
fix(controller): handle empty string input correctly

Previous implementation threw error on empty strings.
Now properly returns analysis with length 0.

Fixes #456
```

```bash
docs: update API examples in README

Add more complex query examples and PowerShell alternatives.
```

## Pull Request Process

### Before Submitting

1. ✅ Run all tests and ensure they pass
2. ✅ Update documentation if needed
3. ✅ Add tests for new functionality
4. ✅ Ensure code follows style guidelines
5. ✅ Update CHANGELOG.md (if applicable)
6. ✅ Rebase on latest main branch

### PR Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
- [ ] All tests pass
- [ ] New tests added
- [ ] Manual testing completed

## Checklist
- [ ] Code follows style guidelines
- [ ] Self-review completed
- [ ] Comments added for complex code
- [ ] Documentation updated
- [ ] No new warnings generated
```

### Review Process

1. Maintainers will review your PR
2. Address any requested changes
3. Once approved, your PR will be merged
4. Your contribution will be acknowledged

### After Merge

1. Delete your feature branch
2. Update your local main branch:
   ```bash
   git checkout main
   git pull upstream main
   ```

## Development Workflow

### Typical Workflow

```bash
# 1. Sync with upstream
git checkout main
git pull upstream main

# 2. Create feature branch
git checkout -b feat/my-feature

# 3. Make changes and test
# ... edit files ...
npm test

# 4. Commit changes
git add .
git commit -m "feat: add my feature"

# 5. Push to your fork
git push origin feat/my-feature

# 6. Create Pull Request on GitHub
```

### Keeping Your Fork Updated

```bash
# Fetch upstream changes
git fetch upstream

# Merge into your main branch
git checkout main
git merge upstream/main

# Push to your fork
git push origin main
```

## Project Structure

Understanding the project structure helps you know where to make changes:

```
stringanalyserstage1/
├── controllers/     # Request handlers
├── routes/         # Route definitions
├── utils/          # Utility functions
├── tests/          # Test files
├── server.js       # Entry point
└── package.json    # Dependencies
```

### Adding New Features

#### New Utility Function

1. Create file in `utils/`
2. Export your function
3. Add tests in `tests/`
4. Import and use in controller

#### New API Endpoint

1. Add handler in `controllers/`
2. Add route in `routes/`
3. Add tests in `tests/api.test.js`
4. Update API documentation

## Questions?

- Open an issue for discussion
- Tag maintainers with `@mention`
- Check existing issues and PRs
- Review documentation

## Recognition

Contributors will be:
- Listed in CONTRIBUTORS.md
- Mentioned in release notes
- Acknowledged in the community

Thank you for contributing! 🎉
