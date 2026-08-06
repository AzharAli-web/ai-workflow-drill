# WORKFLOW.md

## AI-Assisted Workflow Drill

### Feature Built

For this assignment, I built a **Settings Form** using React and Vite. The form includes fields for Full Name, Email, Password, Confirm Password, Theme selection, and a Notifications checkbox. The goal was to compare the quality of AI-generated code using two different prompting approaches while following the same feature requirements.

### Round 1 – Vague Prompt

In the first round, I intentionally used a very simple prompt:

> "Build a React settings form with validation."

I provided no additional context, project structure, accessibility requirements, or coding constraints. The generated form worked at a basic level, but it lacked several important features. Validation was minimal, some inputs did not have proper accessibility attributes, and the component structure was not well organized. I accepted the output with only the changes required to make it run successfully.

### Round 2 – Precise Prompt

For the second round, I started a fresh Cursor chat and used a detailed prompt with clear requirements. I specified the project type (React + Vite), required the use of React Hook Form and Zod for validation, listed every form field, included accessibility requirements such as labels and `aria-invalid`, requested reusable code with Tailwind CSS styling, and added a verification step instructing the AI to review its work, explain manual testing, and identify possible improvements before finishing.

### Comparison Between the Two Branches

The differences between the two implementations were significant. The second branch included more complete validation, better error messages, improved code organization, reusable components, and cleaner styling. Every form field had an associated label, accessibility attributes were properly implemented, and validation covered password length, email format, and password confirmation. The overall code was easier to read, maintain, and extend.

### AI Mistake Found

One issue in the first round was that the generated form did not correctly validate that the Password and Confirm Password fields matched. It also lacked proper accessibility support, such as `aria-invalid` attributes on invalid inputs. I corrected these issues during my review before committing the changes.

### Review Effort

Although the first round was generated quickly, I spent more time reviewing and fixing the code because many details were missing. The second round took longer to generate because of the detailed prompt, but it required much less manual correction. Most of the required functionality was implemented correctly from the beginning.

### Conclusion

This exercise demonstrated that effective AI prompting is more than simply asking the model to generate code. Providing clear constraints, project-specific requirements, accessibility expectations, and a verification step produced higher-quality code that was more reliable and required less review. While the detailed prompt required more effort upfront, it significantly reduced debugging time and resulted in a more maintainable implementation.
