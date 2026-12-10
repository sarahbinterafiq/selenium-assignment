
# Selenium Assignment - Dynamic Controls

## Project Overview
This project contains two automated tests using Selenium WebDriver on the Dynamic Controls page of The Internet website.

Website: https://the-internet.herokuapp.com/dynamic_controls

## Test Cases

### 1. Remove Checkbox
- Open the Dynamic Controls page.
- Click the Remove button.
- Verify that the message "It's gone!" appears.
- Verify that the checkbox is removed from the page.

### 2. Enable Text Field
- Open the Dynamic Controls page in a fresh browser session.
- Verify that the text field is initially disabled.
- Click the Enable button.
- Wait until the text field becomes enabled.
- Enter the name "Sarah Binte Rafiq".
- Verify the entered name and the message "It's enabled!".

## Requirements
- Node.js
- Google Chrome

## Installation

Install the project dependencies:

```bash
npm install
```

## Run Tests

Run both Selenium tests using:

```bash
npm test
```

## Screenshot of Test Results

![Test Results](screenshots/test-results.png)