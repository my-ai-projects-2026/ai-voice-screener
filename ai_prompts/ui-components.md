### TASK
I want you to create a custom ui component to be used in the project. The component should be premium, dynamic and beautiful.


You are given:
1. An **AGENTS.md** file detailing the project's tech stack, core features, and folder structure.
2. A **designSystem.md** use the stitch design system and containing a comprehensive TailwindCSS v4 + Shadcn UI design system specification, including color palettes, typography, components, and responsiveness rules.


**Description of the component**:
- InputField - make an input component with error and success states. extend react-hook-form FieldValues to handle the form state. Make it similar to shadcn/ui input component but with added error and success states. also include the icon prop to display the icon it should be on optional.
  - Props:
   - className: string
   - label: string
   - icon: ReactNode
   - error: boolean
   - success: boolean
   - control: Control
   - name: keyof FieldValues
   - errorMessage: string
   - successMessage: string

- SelectField - make a select field component with error and success states. extend react-hook-form FieldValues to handle the form state. Make it similar to shadcn/ui select component but with added error and success states. also include the icon prop to display the icon it should be on optional.
  - Props:
   - className: string
   - label: string
   - icon: ReactNode
   - error: boolean
   - success: boolean
   - control: Control
   - name: keyof FieldValues
   - errorMessage: string
   - successMessage: string
   - options: Array<{ value: string; label: string }>

- TextareaField - make a textarea field component with error and success states. extend react-hook-form FieldValues to handle the form state. Make it similar to shadcn/ui textarea component but with added error and success states. also include the icon prop to display the icon it should be on optional.
  - Props:
   - className: string
   - label: string
   - icon: ReactNode
   - error: boolean
   - success: boolean
   - control: Control
   - name: keyof FieldValues
   - errorMessage: string
   - rows: number

- CheckboxField - make a checkbox field component with error and success states. extend react-hook-form FieldValues to handle the form state. Make it similar to shadcn/ui checkbox component but with added error and success states. also include the icon prop to display the icon it should be on optional.
  - Props:
   - className: string
   - label: string
   - icon: ReactNode
   - error: boolean
   - success: boolean
   - control: Control
   - name: keyof FieldValues
   - errorMessage: string
   - successMessage: string

- RadioGroupField - make a radio group field component with error and success states. extend react-hook-form FieldValues to handle the form state. Make it similar to shadcn/ui radio group component but with added error and success states. also include the icon prop to display the icon it should be on optional.
  - Props:
   - className: string
   - label: string
   - icon: ReactNode
   - error: boolean
   - success: boolean
   - control: Control
   - name: keyof FieldValues
   - errorMessage: string
   - successMessage: string
   - options: Array<{ value: string; label: string }>

- SwitchField - make a switch field component with error and success states. extend react-hook-form FieldValues to handle the form state. Make it similar to shadcn/ui switch component but with added error and success states. also include the icon prop to display the icon it should be on optional.
  - Props:
   - className: string
   - label: string
   - icon: ReactNode
   - error: boolean
   - success: boolean
   - control: Control
   - isChecked?: boolean
   - name: keyof FieldValues
   - errorMessage: string
   - successMessage: string

- DatePickerField - make a date picker field component with error and success states. extend react-hook-form FieldValues to handle the form state. Make it similar to shadcn/ui date picker component but with added error and success states. also include the icon prop to display the icon it should be on optional.
  - Props:
   - className: string
   - label: string
   - icon: ReactNode
   - error: boolean
   - success: boolean
   - control: Control
   - name: keyof FieldValues
   - errorMessage: string
   - successMessage: string
   - isTimePicker?: boolean
   - formatDate?: string
   - formatTime?: string

- ButtonLoading - make a button loading component that will animate while loading state is true. It should be use shadcn/ui button component and animate it while loading.
  - Props:
   - className: string
   - label: string
   - loading: boolean
   - icon: ReactNode
   - onClick: () => void
   - variant: "default" | "secondary" | "destructive" | "outline" | "ghost" | "link"  
   - size: "default" | "sm" | "lg" | "icon" | "icon-sm" | "icon-lg"  
   - disabled: boolean
   - type: "button" | "submit" | "reset" 


**Design Guidelines**:
- The user values **premium, dynamic designs** with high aesthetic quality. Do not write basic/ugly UI. 
- Use beautiful color palettes, smooth transitions, and glassmorphism where appropriate.



**Notes**:
- Incorporates react-hook-form and shadcn/ui components.
- Always use Shadcn components and do not use form elements like input,button.
- Make a proper ui for login and sign up page.
- put everything in components folder `/components/shared/forms`
- make an index file to export all the components.