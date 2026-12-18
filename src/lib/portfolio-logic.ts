import type { ProjectCategory, ProjectItem, TerminalCommand } from "../data/portfolio";

export interface ContactFormInput {
  name: string;
  email: string;
  message: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactFormInput, string>>;
}

export function filterProjectsByCategory(
  projects: ProjectItem[],
  category: ProjectCategory
): ProjectItem[] {
  if (category === "All") {
    return projects;
  }
  return projects.filter((project) => project.category === category);
}

export function resolveTerminalCommand(
  commands: TerminalCommand[],
  commandId: string
): TerminalCommand | undefined {
  return commands.find((cmd) => cmd.id === commandId) ?? commands[0];
}

export function validateContactForm(input: ContactFormInput): ContactValidationResult {
  const errors: Partial<Record<keyof ContactFormInput, string>> = {};
  const trimmedName = input.name.trim();
  const trimmedEmail = input.email.trim();
  const trimmedMessage = input.message.trim();

  if (trimmedName.length < 2) {
    errors.name = "Please enter your name (at least 2 characters).";
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(trimmedEmail)) {
    errors.email = "Please enter a valid email address.";
  }

  if (trimmedMessage.length < 10) {
    errors.message = "Please enter a message of at least 10 characters.";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
