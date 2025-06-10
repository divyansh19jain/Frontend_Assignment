# Frontend Assignment: Refactor a User Profile Component

Welcome to the senior frontend assignment. This task evaluates your ability to analyze existing code, identify areas for improvement, and apply best practices in refactoring for clarity, maintainability, and testability.

You are given a single, working React component, `UserProfile.js`. While it works, it has several design flaws.

## The Task

Your mission is to refactor the provided `UserProfile.js` component and its usage in `App.js`. You are not just fixing bugs; you are improving its architecture.

## Requirements

1.  **Refactor for Quality:** Refactor the code to address issues related to:
    *   **Separation of Concerns:** Logic, data fetching, and rendering are currently mixed.
    *   **State Management:** State handling could be cleaner and more robust.
    *   **Reusability & Testability:** The current component is monolithic and hard to test.
2.  **Add a Feature:** After refactoring, add a "Followers" list. You can fetch a user's followers from the `followers_url` property returned by the main user API.
3.  **Testing:** Add at least one meaningful test for a piece of your refactored logic or a component. You can use a library like Jest and React Testing Library.

## Submission

1.  Clone this repository.
2.  Create a new branch for your work.
3.  Once you are done, push your branch and open a Pull Request.
4.  In the PR description (or a `JUSTIFICATION.md` file), provide a summary of the key changes you made and *why* they represent an improvement.

## Justification

Your justification should explain:
*   The overall refactoring strategy you chose.
*   How your changes improve testability and maintainability.
*   Your approach to testing and why you chose to test that specific part.
