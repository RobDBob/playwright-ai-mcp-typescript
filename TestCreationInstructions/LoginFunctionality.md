# Playwright MCP Agent — Login Functionality Testing

## Objective

Use the already configured **Playwright MCP server** to execute functional tests against the login page:

https://practicetestautomation.com/practice-test-login/

Perform browser interactions through the available Playwright MCP tools. Validate login functionality using positive and negative test scenarios, and report the results.

## Execution Instructions

1. Navigate to the login page using Playwright MCP.
2. Inspect the page to identify the username field, password field and Submit button.
3. Interact with the application using the available browser tools.
4. Execute each test scenario independently, starting from a clean login state.
5. Validate actual behaviour against the expected results.
6. Do not assume a test passed solely because an action completed successfully.
7. Do not modify application code or bypass the UI to simulate successful authentication.
8. Record observed results and any unexpected behaviour.

## Test Data

| Parameter | Value |
|---|---|
| Valid username | `student` |
| Valid password | `Password123` |
| Invalid username | `incorrectUser` |
| Invalid password | `incorrectPassword` |
| Expected success URL | `/logged-in-successfully/` |

## Test Scenarios

### TC-001 — Successful Login (Positive)

**Steps:**
1. Navigate to the login page.
2. Enter `student` in the username field.
3. Enter `Password123` in the password field.
4. Click Submit.

**Expected results:**
- User is redirected to `/logged-in-successfully/`.
- A success message containing "Congratulations" or "successfully logged in" is displayed.
- A Log out button is visible.

### TC-002 — Invalid Username (Negative)

**Steps:**
1. Navigate to the login page.
2. Enter `incorrectUser` as the username.
3. Enter `Password123` as the password.
4. Click Submit.

**Expected results:**
- Authentication is rejected.
- Error message `Your username is invalid!` is displayed.
- User is not redirected to the success page.

### TC-003 — Invalid Password (Negative)

**Steps:**
1. Navigate to the login page.
2. Enter `student` as the username.
3. Enter `incorrectPassword` as the password.
4. Click Submit.

**Expected results:**
- Authentication is rejected.
- Error message `Your password is invalid!` is displayed.
- User is not redirected to the success page.

## Additional Exploratory Scenarios

Execute the following scenarios after completing the three primary tests.

| ID | Scenario | Validation |
|---|---|---|
| TC-004 | Empty username | Verify authentication is rejected |
| TC-005 | Empty password | Verify authentication is rejected |
| TC-006 | Both fields empty | Verify authentication is rejected |
| TC-007 | Username with altered letter casing | Record observed case-sensitivity behaviour |
| TC-008 | Password with altered letter casing | Verify authentication is rejected |
| TC-009 | Credentials with leading/trailing spaces | Record observed handling |
| TC-010 | Submit using Enter | Verify whether keyboard submission works |
| TC-011 | Logout after successful login | Verify logout and return to unauthenticated state |

For exploratory scenarios, do not invent requirements or classify unspecified behaviour as a defect without supporting evidence.

## Execution Constraints

- Use the configured Playwright MCP tools for all browser interactions.
- Prefer accessible roles, labels and stable selectors over fragile CSS or XPath selectors.
- Wait for observable page states rather than using arbitrary timeouts.
- Avoid unnecessary repeated browser actions.
- Continue executing independent scenarios if one test fails.
- Do not attempt to repair the application or change test expectations to obtain passing results.
- Capture screenshots or other available diagnostic evidence when failures occur.

## Reporting Requirements

Produce a structured test execution report containing:

| Test ID | Scenario | Status | Actual result | Evidence |
|---|---|---|---|---|
| TC-001 | Successful login | PASS / FAIL | Observed behaviour | URL, message |
| TC-002 | Invalid username | PASS / FAIL | Observed behaviour | Error text |
| TC-003 | Invalid password | PASS / FAIL | Observed behaviour | Error text |

Include all additional scenarios executed.

Use **PASS**, **FAIL**, **BLOCKED** or **NOT RUN** as appropriate. Do not report a test as passed unless its expected results were verified.

### Final Summary

Provide:
- Total tests executed, passed, failed and blocked.
- Details of failed scenarios, including expected versus actual results.
- Any unexpected behaviour or potential defects.
- Any limitations encountered with the application or MCP tools.
- A concise assessment of the login functionality based on the evidence collected.

**Important:** Execute the tests against the live application. Do not generate Playwright test scripts as a substitute for browser execution. Do not fabricate execution results, screenshots or evidence.