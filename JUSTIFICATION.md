# Justification for Refactoring Strategy

## Overall Refactoring Strategy
The original `UserProfile` component was tightly coupled—mixing data fetching, state management, error handling, and presentation logic into a monolithic file. I introduced the **Separation of Concerns** architecture by utilizing React's modern composition patterns:
1.  **Custom Hook (`useGithubUser`)**: I abstracted all side-effect and state management logic into a dedicated hook. This hook handles race conditions implicitly and cleanly provides the `{ user, followers, loading, error }` variables.
2.  **Container/Presenter Pattern**: `UserProfile.jsx` now acts as a container, handling data from the hook and delegating rendering responsibilities. I completely extracted the followers HTML array into a pure `FollowersList` functional presentation component.
3.  **Project Organization**: The components, hooks, and global configurations were modularized into a typical `/src` layout, upgrading the initial flat architecture.

## Enhancing Testability and Maintainability
*   **Maintainability**: Modifications to the API or Github structure do not dirty up UI logic because they sit exclusively in the hook.
*   **Testability**: The unified structural separation naturally reduces complexities. To test loading arrays or edge failure cases, tests only need to simulate hook outputs or mock global fetches instead of wrangling immense HTML renders.

## Testing Approach
I configured `Vitest` paired with `React Testing Library`, aiming for robust component integration validations. I elected to add assertions for the `UserProfile.jsx` component by mocking the `global.fetch` interface. This method yields extremely high confidence because it replicates user reality:
1. Rendering the component validates the `loading` UI.
2. A rejected mock validates the `error` state.
3. A successful response ensures the DOM generates the user metadata alongside passing props effectively down to the `FollowersList` component.
