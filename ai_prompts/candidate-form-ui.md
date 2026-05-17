### Task
create a candidate form page for creation of candidate. read the attached screenshot as reference. make the component separate. use the components when necessary `components/shared/*`. make each section as a component and place it on `features/candidates/ui.components`.

You are given:
1. An **AGENTS.md** file detailing the project's tech stack, core features, and folder structure.
2. A **designSystem.md** use the stitch design system and containing a comprehensive TailwindCSS v4 + Shadcn UI design system specification, including color palettes, typography, components, and responsiveness rules.

### Notes
- Use the `PageHeader` from `components/shared/` as the header. 
- Use the `Button` from `components/shared/`
- User th `{InputField,SelectField, TextareaField, DateField}` whenever there's an input component. Don't use the default HTML input components.
- Separate each section of the form into a separate component and place it on `features/candidates/ui.components`.

- Components Candidate
  - <PersonalInformation /> 
  - <ProfessionalDetail />
  - <Certification />
  - <ResumeUpload>
- Onsubmit just console log the form data. Don't implement any API call.

### Example 
``` 
<main>
<PageHeader>
   <Button>Save Candidate</Button>
</PageHeader>
<div>
</div>
</main>
```