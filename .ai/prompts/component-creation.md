# AI Prompt Template: Component Creation

Use this prompt template when creating a new UI component in AgentForge.

---

## Prompt

```
Create a new React component called "{COMPONENT_NAME}" for the "{FEATURE_NAME}" feature.

### Component Description
{DESCRIPTION}

### Component Type
- [ ] Presentation (UI only, no data fetching)
- [ ] Container (with data fetching)
- [ ] Form (with validation)
- [ ] Layout (structural component)
- [ ] Composite (composed of multiple sub-components)

### Props Interface
Define the props the component should accept:
{PROPS_DEFINITION}

### Behavior
{DETAILED_BEHAVIOR_DESCRIPTION}

### States to Implement
- [ ] Loading state
- [ ] Error state
- [ ] Empty state
- [ ] Success state

### Accessibility Requirements
- [ ] Keyboard navigation
- [ ] ARIA labels
- [ ] Screen reader support
- [ ] Focus management

### Responsive Behavior
- Mobile: {MOBILE_BEHAVIOR}
- Tablet: {TABLET_BEHAVIOR}
- Desktop: {DESKTOP_BEHAVIOR}

### Rules to Follow
1. Component must be under 200 lines
2. Use functional component with TypeScript
3. Use shadcn/ui components as building blocks
4. Use Tailwind CSS for styling (no inline styles)
5. Implement all required states (loading, error, empty)
6. Props must be typed with an interface
7. Destructure props in function signature
8. Use `useCallback` for handlers passed to children
9. Use `useMemo` for expensive computations
10. Follow import order rules
11. Export as named export
12. Add JSDoc documentation

### File Location
src/features/{FEATURE_NAME}/components/{COMPONENT_NAME}.tsx

### Dependencies
{LIST_OF_DEPENDENCIES}
```

---

## Usage Example

```
Create a new React component called "ProjectCard" for the "projects" feature.

### Component Description
A card component that displays project summary information with actions for editing, archiving, and viewing details.

### Component Type
- [x] Presentation (UI only, no data fetching)

### Props Interface
interface ProjectCardProps {
  project: Project;
  onEdit: (projectId: string) => void;
  onArchive: (projectId: string) => void;
  onDelete: (projectId: string) => void;
  isArchiving?: boolean;
}

### Behavior
- Displays project name, description (truncated), status badge, member count, and due date
- Hover shows action buttons (edit, archive, delete)
- Click on card body navigates to project detail
- Archive button shows confirmation dialog
- Delete button shows confirmation dialog with warning

### States to Implement
- [x] Loading state (isArchiving prop)
- [ ] Error state (handled by parent)
- [ ] Empty state (not applicable for single card)
- [x] Success state (normal display)

### Responsive Behavior
- Mobile: Full width, stacked layout
- Tablet: Half width in grid
- Desktop: Third width in grid

### Dependencies
- Card from shadcn/ui
- Badge from shadcn/ui
- Button from shadcn/ui
- AlertDialog from shadcn/ui
- date-fns for date formatting
```
